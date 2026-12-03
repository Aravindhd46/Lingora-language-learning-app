# Lingora backend operations

The existing app and API run on Node.js 22.23.5. The API uses the bundled SQLite driver and has no separate package installation. Launch development from the app folder:

```powershell
node --env-file-if-exists=.env server/index.mjs
```

The API defaults to `127.0.0.1:3001`. Run Vite in a separate terminal. The development proxy forwards `/api` requests to port 3001. Check the backend with `GET /api/health`.

The SQLite database defaults to `data/lingora.sqlite`. It is account-scoped, uses foreign keys and WAL mode, and runs versioned SQL migrations at startup. Use SQLite's backup tools or a host-volume snapshot for live backups. Protect backups as private data. Run one application instance on a durable local volume. A multi-instance installation needs shared persistence and rate limiting.

## Production

1. Run `pnpm.cmd install --frozen-lockfile` and `pnpm.cmd run build`.
2. Copy `server/env.example` to the app root as `.env`. Set `NODE_ENV=production`, `LINGORA_PUBLIC_ORIGIN` to the app's exact HTTPS origin, and `LINGORA_DB` to a path on persistent storage outside the web root.
3. Start the backend on a private listener behind a TLS reverse proxy. Forward the site's app and API paths to the same backend so cookies and browser microphone permissions use the same HTTPS origin. The backend serves `dist/`.
4. Keep environment files and the database outside public downloads. Set the reverse proxy to accept only the deployment hostname and cap bodies at slightly over 2 MiB. The backend's built-in IP limit sees the reverse proxy's connection address by default, so configure per-client throttles at the trusted proxy as well.
5. Verify account registration, login, reload, practice progress, deletion/export controls, offline startup, and supported microphone flows in a real browser before publishing.

## Services and privacy

- Chat requires a configured Chat Completions-compatible provider and an authenticated account. Lingora sends the learner's messages, course, and supplied learning context to the configured provider. Conversations are saved by account, language, and mode. Users can clear chat history or delete their account.
- Acoustic feedback requires a provider or gateway that implements the speech JSON contract in `env.example`. Only configure language codes whose acoustic assessment support has been verified with that provider. Local recording and browser recognition continue independently. The server does not save the audio or derive a score from a transcript.
- Verification and reset delivery require an HTTPS mail webhook that accepts the JSON contract in `env.example` and sends the provided frontend link to the recipient. The API stores only a digest of each expiring account token. Local accounts can be used without a mail gateway.
- The API offers authenticated export and password-confirmed deletion. Tokens, password hashes, and raw recordings are excluded from account exports. Account deletion cascades to saved progress, sessions, and tutor messages in SQLite. Document how your deployment's backups and external providers handle retention.

Run the server integration tests with `node --test server/backend.test.mjs`. These tests use a temporary or in-memory database and mocked provider responses. Test actual provider output and account email delivery separately when configured.


## Google sign-in

Create a Google OAuth web application and configure its consent screen. Set `LINGORA_GOOGLE_CLIENT_ID`, `LINGORA_GOOGLE_CLIENT_SECRET`, and `LINGORA_PUBLIC_ORIGIN`. Register the exact authorized redirect URI `<LINGORA_PUBLIC_ORIGIN>/api/auth/google/callback`. For local testing use your Vite origin, such as `http://127.0.0.1:8443`, and register that redirect separately from production.

The app uses the authorization code flow with a server-side client secret, one-time browser-bound state, S256 PKCE, nonce binding, and signed ID token validation. Lingora identifies Google accounts by their stable Google subject. If the email already belongs to an existing password account, Google sign-in shows the password sign-in path. A Google-only account may be deleted shortly after a fresh Google sign-in.

### Text-to-speech gateway

Device voices can play locally. For signed-in fallback playback, set `LINGORA_TTS_URL` to an HTTPS audio gateway or a trusted local loopback gateway. Set `LINGORA_TTS_LOCALES` to the comma-separated locales supported by the gateway and keep any `LINGORA_TTS_KEY` on the server. Requests contain the selected lesson text, its locale, and whether slow speech was requested. They do not contain account identifiers. The gateway returns raw MP3, WAV, or Ogg audio up to 2 MiB. Lingora does not store the generated clip. Verify the gateway's voice quality, locale mapping, retention, and paid quota before enabling it.
