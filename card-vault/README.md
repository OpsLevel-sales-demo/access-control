# card-vault (Sentry demo app)

A small Vite + React frontend that reproduces a Sentry issue on purpose:

- **Bug:** clicking **Sign in with SSO** returns a user with no `name` field, so
  `getGreetingName` (`src/auth.js:21:31`) calls `.split` on `undefined`
  inside `signIn` (`src/auth.js:29`).
- **Misrouting:** the app reports as release `card-vault@1.0.0` using
  `@sentry/react`, but `.env.example` points `VITE_SENTRY_DSN` at the Go
  `access-control` Sentry project.

## Run

```bash
cp .env.example .env   # put a real DSN in VITE_SENTRY_DSN
npm install
npm run dev            # click "Sign in with SSO" to send the error to Sentry
npm test
npm run lint
```
