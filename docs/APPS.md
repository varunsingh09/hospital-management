# Website and apps

## Website

`npm start` also starts the website at http://localhost:5190. Its texts are written in the panel under "Website", its colour and logo come from "Hospital settings", "Colour and logo". "Patient login" opens the patient app in the browser, at `/app/`.

| Setting | Meaning |
|---|---|
| `WEBSITE_PORT` | Port, normally 5190 |
| `WEBSITE_URL` | The address people use. It goes into the site map and into search engines, so it must be right in production |
| `API_URL` | Only if the backend runs on another computer. Empty: this computer |

Search engines find `/sitemap.xml` and `/robots.txt`. Every page is complete without JavaScript.

## Try the apps

You need Node.js and, for a phone, the phone in the same network.

```
npm --prefix mobile install
npm run patient-app
npm run staff-app
```

Press `w` to open the app in the browser, `a` for an Android emulator, `i` for the iOS simulator (Mac only).

For a real phone, first set `PUBLIC_API_URL` in `.env` to the address of this computer, such as `http://192.168.1.20:4000`. `localhost` on a phone is the phone itself.

| App | Test login |
|---|---|
| Patient | Any mobile number, then the code `TEST_LOGIN_CODE` from `.env`. `98000 10009` belongs to the invented patient Farida Begum: choose "Has a patient number", UHID from the panel, born 09/08/1972 |
| Staff | As in the panel, for example `doctor@test.local` with `TEST_STAFF_PASSWORD` |

If you need two-step login, set it up in the panel first.

## Build for phones

The apps use parts that Expo Go does not have (Razorpay), so they need an own build. You need Android Studio, and for iOS a Mac with Xcode.

```
npm --prefix mobile run android:patient
npm --prefix mobile run android:staff
npm --prefix mobile run ios:patient
npm --prefix mobile run ios:staff
```

Before the first build choose your own `APP_ID` in `.env`, such as `in.yourhospital`. It cannot be changed after the app is in a store. A release needs `PUBLIC_API_URL` with https, and accounts at Google Play and Apple.

## Push messages

1. Create a project at https://console.firebase.google.com and add four apps in it: Android and iOS, each with the ids `<APP_ID>.patient` and `<APP_ID>.staff`.
2. Put the files into `mobile/firebase/`: `patient-google-services.json`, `staff-google-services.json`, `patient-GoogleService-Info.plist`, `staff-GoogleService-Info.plist`.
3. In `mobile`: `npx expo install @react-native-firebase/app @react-native-firebase/messaging expo-build-properties`. For iOS also set `useFrameworks` to `static` with `expo-build-properties`, as the Firebase guide says, and upload the APNs key at Firebase.
4. In Firebase, Project settings, Service accounts, create a key. Copy three values from the file into `.env`: `project_id` to `FCM_PROJECT_ID`, `client_email` to `FCM_CLIENT_EMAIL`, `private_key` (with its `\n`, in one line) to `FCM_PRIVATE_KEY`. Set `PUSH_PROVIDER=fcm`.
5. Build the apps again.

A push message has the same text as the notification in the app and never names an illness or a result. It goes only to phones that are logged in; logging out ends it.

## After a change to the patient app

`npm --prefix mobile run website` builds it again for the website.

## What has been tested

Both apps were tested in a browser with the real backend, and both bundle for Android and iOS without errors. They have **not** been run on a real phone yet. Not tried: the camera, the safe storage of the phone, Razorpay and Cashfree with a real account, and Firebase.

Which payment gateways the patient app offers, and the text on the button, are set in the panel under Money, Online payments. In the phone app only Razorpay works, on the website both. The staff app has check-in and check-out under "Me".
