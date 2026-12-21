# AnimeHub OS — Android

Native Android application workstream. This is an application shell, not replacement Android firmware or a kernel.

## Requirements
- Android Studio with compatible JDK and Android SDK.
- Open this directory as a Gradle project.
- Build a debug APK with Android Studio or ./gradlew assembleDebug after generating the Gradle wrapper.

## Current foundation
- Kotlin Android Activity and minimal offline launch screen.
- No account credentials, API keys or OAuth tokens stored in the app.
- Network integration and Google OAuth are intentionally not enabled yet.

## Next
Navigation, local database, secure browser OAuth, app links, share target, notification controls, tests and signed release pipeline.
