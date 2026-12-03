# Lingora

Lingora is a Vite/React app with Kannada and Japanese lessons, practice, and an optional Node/SQLite account and AI service. Use Node.js 22.13 or newer in the 22.x line and pnpm 10.34.3.

## Local setup

Run these commands from the directory containing `package.json`. In Windows PowerShell use the `.cmd` commands shown below. On macOS or Linux use `pnpm`.

```powershell
pnpm.cmd install --frozen-lockfile
pnpm.cmd run dev:full
```

Keep the terminal open and visit [http://127.0.0.1:8443/](http://127.0.0.1:8443/) on the same computer. The launcher starts Vite on port 8443 and the API on port 3001. If you already have Vite open on that port, stop that instance before starting the launcher. Guest learning works without AI credentials.

## Checks

```powershell
pnpm.cmd run typecheck
pnpm.cmd test
pnpm.cmd run build
```

The browser suites are `node tests/browser/smoke.mjs` and `node tests/browser/offline.mjs`. Use Windows Chrome and set `LINGORA_PLAYWRIGHT_MODULE` to the installed Playwright package path when the package is outside this project. Each suite starts and stops its own loopback servers. Validate with real Kannada and Japanese device voices and a real microphone before releasing.

## Production setup

1. Run `pnpm install --frozen-lockfile` and `pnpm run build` on the build host.
2. Deploy `dist/`, `server/`, and `package.json` together. Store the SQLite file on a persistent volume. Back it up using a consistent SQLite backup and test restoration.
3. Copy `server/env.example` to `.env` on the application server and set `NODE_ENV=production`, an HTTPS `LINGORA_PUBLIC_ORIGIN` and a persistent database path. Set provider credentials only on the server. Start with `pnpm run start`.
4. Terminate TLS at a trusted reverse proxy, preserve the browser host header, and forward all frontend and API paths to the local app server. Keep the Node listener private. Use a single application process with the bundled SQLite database unless you redesign the persistence and process-level rate limiting.
5. Verify account creation, sign-in, progress synchronisation, recovery and export. Verify the actual configured mail, AI and speech providers before enabling them for learners.

The production service worker caches the versioned application shell and curriculum bundle. Account and provider requests go to the server. Device voices and online speech services depend on the browser and OS. Keep uploaded voice recordings and tutor messages out of access logs, and check your provider retention settings before launch.

## Content review

The live course lists only units containing lessons. See `CURRICULUM_COVERAGE.md` for audited counts and review status.

## Android debug APK

Install Android Studio with Android SDK Platform 36, then run from the project folder using Node 22 and pnpm 10:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\build-tools\build-android.ps1
```

The script uses Capacitor 8.6.3 to package the Android web bundle and builds `android/app/build/outputs/apk/debug/app-debug.apk`. The execution policy flag applies to this PowerShell process only. Set `ANDROID_HOME` and `JAVA_HOME` if the SDK or JDK is installed outside the usual location.

The debug build is intended for testing the bundled guest experience. Account and tutor features need a reachable backend and Android API-origin integration before they can be tested on a phone.

### Build an Android APK in GitHub Actions

Push the project, including `.github/workflows/android-apk.yml`, to a GitHub repository with Actions enabled. The workflow runs automatically on relevant pushes to `main` or `master`. For a manual build, open **Actions → Lingora Android APK → Run workflow**. GitHub requires the workflow file on the default branch for manual runs.

After a successful run, open its **Artifacts** section and download **Lingora-debug**. Extract the downloaded ZIP, transfer `Lingora-debug.apk` to your Android phone, and open it from Files. If Android prompts you, allow that app to install unknown apps, complete the installation, then turn that permission off again. The APK is debug signed and intended for testing.

The GitHub runner installs the Android toolchain and builds the APK. The package bundles guest lessons, while sign-in, sync, and AI require Android backend integration. A debug build from another runner may have a different signing key, so Android can reject it as an update to a previously installed debug APK. Export or sync any progress you need before uninstalling an earlier build.


## Android voice testing

The Android workflow renders original curriculum text offline with Open JTalk (Japanese) and eSpeak NG (Kannada, Tamil and English). It packages the deduplicated MP3s and engine notices in the APK. This synthetic audio is a pronunciation aid and awaits native-speaker listening review. Normal and slow controls use the same clip with pitch-preserving playback. Profile offers optional automatic narration and a teaching-language switch. The Tamil lesson opening is a generic guided instruction; contextual introductions and grammar explanations without authored Tamil translations remain in English.

On the target phone, with network disconnected, play a Kannada word and Japanese phrase at both speeds, play a dialogue example, and play a Tamil vocabulary meaning. Turn automatic narration on and navigate out mid-playback. In Practice > Speaking, use Say it aloud, grant microphone access, read the phrase, and check the transcript. Try Stop listening, silence, denial, retry and putting the app in the background. Separately select Record and listen back to verify actual capture, the input meter and clip playback. The speech service and the separate record-and-replay flow have distinct microphone sessions.

Recognition is provided by Android and can depend on the installed recognition service, network, and language support. Exact transcript feedback is not acoustic scoring. Lingora never generates an acoustic score from transcript comparison. Acoustic feedback and online synthesis require the configured backend gateways. No provider account was provisioned.
