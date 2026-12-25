/** Writes docs/openapi.json from a running server; Postman and Insomnia import it. */
import { writeFile } from 'node:fs/promises';
const res = await fetch(`http://localhost:${process.env.PORT || 4000}/docs/openapi.json`);
if (!res.ok) throw new Error(`The server answered ${res.status}. Is SWAGGER_ENABLED=true?`);
await writeFile('../docs/openapi.json', JSON.stringify(await res.json(), null, 1));
