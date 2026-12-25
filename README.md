# Campus Atlas Demo APK

Campus Atlas is a visual-only Android demo for the KNIT college mini-project presentation. It is intentionally independent from the live website backend.

## What this APK demonstrates

- Campus Atlas branding and dashboard layout.
- Student, faculty and admin preview roles.
- Resource discovery with sample campus resources.
- Sample bookings, waitlist and notifications.
- Basic admin analytics and management preview.
- Dark and light theme toggle.
- Mobile navigation and responsive layouts.
- Offline operation. No login, OTP, database, API or network connection is required.

All displayed data is illustrative and is not connected to the live Campus Atlas website. Use the live website when you need to demonstrate real authentication and reservation functionality.

## Build the APK with GitHub Actions

1. Create a GitHub repository and upload the contents of this folder to its root.
2. Open the repository's **Actions** tab.
3. Select **Build Campus Atlas Demo APK**.
4. Choose **Run workflow** and run it on the default branch.
5. When the workflow succeeds, open its run page and download the `campus-atlas-demo-apk` artifact.
6. Extract the artifact. It contains `app-debug.apk`.
7. Transfer the APK to your Android phone and install it. Android may ask you to allow installation from that file manager/browser.

The workflow installs the Android SDK and Gradle in GitHub's build environment, so they do not need to be installed on your computer.

## Build locally with Android Studio

Requirements:
- Android Studio with Android SDK Platform 35 and Build Tools 35.0.0.
- JDK 17.
- Gradle 8.9 (Android Studio can use the compatible Gradle distribution).

Open this folder as an Android project and run the `app` configuration. Or from a terminal with Gradle and the Android SDK configured:

```bash
gradle --no-daemon assembleDebug
```

The debug APK is generated at:

```text
app/build/outputs/apk/debug/app-debug.apk
```

## Application details

- App name: Campus Atlas
- Application ID: `in.ac.knit.campusatlasdemo`
- Version: `1.0`
- Minimum Android version: Android 6.0 (API 23)
- Target SDK: 35

## Important note

This is a presentation companion only, not an official KNIT application. It does not store credentials or make real reservations. The website remains the source for live functionality.
