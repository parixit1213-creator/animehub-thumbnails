# AnimeHub OS — Android track

This folder is the native Android launcher/application track, separate from the CreatorOS web app.

## Current scope
- Native Android launcher shell (home intent), branded app entry and safe deep links to CreatorOS.
- Future work: app drawer, widgets, notifications, accessibility review, device compatibility and signed release builds.
- A launcher app is **not** a replacement Android operating system or custom ROM. A full ROM requires device-specific AOSP/LineageOS work, kernel/device trees, bootloader support and extensive hardware testing.

## Build
Open this folder in Android Studio with a compatible Android Gradle Plugin/Gradle installation. Set SDK 35 or newer. Build a debug APK locally first; do not distribute an unsigned or untested build.

## Safety and privacy
No root access, bootloader unlocking, partition flashing, device wipe, or privileged permission is part of this starter. Do not flash firmware on a daily-use phone. Back up the device and use official device-specific documentation before any future ROM work.

## Integration
The launcher opens the CreatorOS web workspace. Authentication and YouTube data must remain on the secure backend; never embed OAuth secrets in the APK.