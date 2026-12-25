#!/usr/bin/env bash
# Installs MongoDB on this computer (Ubuntu, Linux Mint, Debian 12) and moves the hospital data into it: npm run mongodb
# Asks for your password only for the installation. Safe to run again. The old data in .data/mongodb stays as a backup.
set -euo pipefail
cd "$(dirname "$0")/.."
CONF=${MONGOD_CONF:-/etc/mongod.conf}
APT=${APT_DIR:-/etc/apt}
say() { printf '\n%s\n' "$*"; }
stop() { printf '\nStopped: %s\n' "$*" >&2; exit 1; }
ask() { read -r -p "$1 Type yes to go on: " a; [ "$a" = yes ] || stop "nothing more was changed."; }
# Value of a setting in the file, such as: setting port
setting() { sudo cat "$CONF" 2>/dev/null | sed -nE "s/^[[:space:]]+$1:[[:space:]]*\"?([^\"#[:space:]]+).*/\1/p" | head -1; }

[ "$(id -u)" -ne 0 ] || stop "please run it without sudo; it asks for your password itself."
[ -f .env ] || stop "there is no .env yet. Run: npm run setup"
grep -qE '^MONGODB_URL="?local"?[[:space:]]*$' .env || stop "MONGODB_URL in .env is not \"local\", so this project already uses another database."
node scripts/move-db.mjs check

fresh=no
if ! command -v mongod >/dev/null; then
  . /etc/os-release; name=${UBUNTU_CODENAME:-${VERSION_CODENAME:-}}
  case "$name" in
    focal|jammy|noble) version=8.0; repo="ubuntu $name/mongodb-org/$version multiverse" ;;
    resolute) version=9.0; repo="ubuntu $name/mongodb-org/$version multiverse" ;;
    bookworm) version=8.0; repo="debian $name/mongodb-org/$version main" ;;
    *) stop "MongoDB offers no package that I know for \"${PRETTY_NAME:-this system}\". See https://www.mongodb.com/docs/manual/installation/" ;;
  esac
  say "Installing MongoDB $version for ${PRETTY_NAME:-$name}"
  # Another MongoDB source, perhaps for another Ubuntu, would win with its higher version number and then not fit this system.
  while IFS= read -r file; do
    [ -n "$file" ] || continue
    if [ "$file" = "$APT/sources.list" ]; then sudo sed -i.before-hospital -E '/repo\.mongodb\.(org|com)/s/^[[:space:]]*deb/# deb/' "$file"; else sudo mv "$file" "$file.disabled"; fi
    echo "Switched off an older MongoDB source: $file"
  done < <(grep -lsE '^[^#]*repo\.mongodb\.(org|com)' "$APT/sources.list" "$APT"/sources.list.d/*.list "$APT"/sources.list.d/*.sources || true)
  sudo apt-get update || echo "Some other package source on this computer has a problem; going on."; sudo apt-get install -y curl gnupg ca-certificates
  curl -fsSL -o /dev/null "https://repo.mongodb.org/apt/${repo%% *}/dists/$name/mongodb-org/$version/Release" || stop "the package list for $name could not be reached. Check the internet connection."
  curl -fsSL "https://pgp.mongodb.com/server-$version.asc" | sudo gpg --yes --dearmor -o "/usr/share/keyrings/mongodb-server-$version.gpg"
  echo "deb [ arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/mongodb-server-$version.gpg ] https://repo.mongodb.org/apt/$repo" | sudo tee "$APT/sources.list.d/mongodb-org-$version.list" >/dev/null
  sudo apt-get update || true; want=$(apt-cache madison mongodb-org | awk -v r="$name/mongodb-org/$version" 'index($0, r) { print $3; exit }')
  [ -n "$want" ] || stop "the MongoDB source for $name offers no package. Please send me the output above."
  # All parts by version: without this, apt may choose parts of another version
  sudo apt-get install -y --allow-downgrades "mongodb-org=$want" "mongodb-org-database=$want" "mongodb-org-server=$want" "mongodb-org-mongos=$want" "mongodb-org-tools=$want" || stop "apt could not install MongoDB $want. Please send me the output above."
  hash -r; command -v mongod >/dev/null || stop "MongoDB was not installed. Please send me the output above."; fresh=yes
else say "MongoDB is installed already: $(mongod --version | head -1)"; fi
sudo test -f "$CONF" || stop "$CONF does not exist. This MongoDB was not installed from the usual package."

[ "$(setting authorization)" != enabled ] || stop "your MongoDB asks for a password. Please create a login for the database \"hms\" and enter the address in .env yourself (docs/INSTALL.md, Database)."
port=$(setting port); port=${port:-27017}; set_name=$(setting replSetName)
if [ -z "$set_name" ]; then
  [ "$fresh" = yes ] || ask "Your MongoDB has to run as a \"replica set\" (needed for transactions). I add this to $CONF and restart it. Other programs that use it are interrupted for some seconds."
  set_name=hms; sudo cp "$CONF" "$CONF.before-hospital"
  printf '\n# Added for the hospital management system: transactions need a replica set\nreplication:\n  replSetName: %s\n' "$set_name" | sudo tee -a "$CONF" >/dev/null
  sudo systemctl enable mongod; sudo systemctl restart mongod
else sudo systemctl enable mongod; sudo systemctl start mongod; fi
sudo systemctl is-active --quiet mongod || { sudo journalctl -u mongod -n 15 --no-pager || true; stop "MongoDB does not start; the lines above say why."; }

say "Moving the data"
node scripts/move-db.mjs move "mongodb://127.0.0.1:$port/hms?replicaSet=$set_name"
