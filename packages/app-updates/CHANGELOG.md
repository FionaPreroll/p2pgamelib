# Changelog

All notable changes to `@fionapreroll/app-updates` are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- The repository is now FionaPreroll/p2pgamelib: `repository` in `package.json` and the links in the README lead there. Old links still forward.

## [0.2.0] - 2026-12-16

### Added

- A move to a new signing key: Android installs an update only if it is signed with the same key as the app installed. `version.json` may name the APK's signer (`signer`, the certificate's SHA-256 in lowercase hex), and the native side tells the app's own (`info().signer`). A newer build signed with another key is `reinstall` in `check()` instead of `newer`, and `install()` returns `reinstall` without downloading it. Where the release does not name its signer, the plugin compares the downloaded APK's certificate with the app's and does not hand it to Android's installer, which would only fail.
- `offerReinstall(release, text, options)` in `/dialog`: tells the player to uninstall the app and install the new version anew, with a link to the release page (`releasePage` in the options). `updateOnStart` shows it through the new `reinstall` of `StartDialogs`; without one, it offers the update as before, and the offer says the same once it finds the other key.
- `FakeUpdater` plays the signers too: `installedSigner` and `apkSigner`.

### Changed

- Two more texts for the app to give: `updateReinstall` (with `{build}`) and `updateOpenRelease`. `Release` has a `signer`, null where the release does not name one.

## [0.1.0] - 2026-11-03

### Added

- Updates for Android apps made with Capacitor, from the app's own GitHub release, as Spark Hunt had them: looking for a newer build, downloading it with pause and resume, also after the app was closed, and handing it to Android's installer as a session that reports back.
- The dialogs, in the app's own texts: the question at the first start, and the offer, with the download's size, a warning on mobile data, progress, pausing, the right to install apps and the installer's answers.
- The releases to read from are named in the app's Capacitor config, so the page cannot name another place.
- `FakeUpdater` in `@fionapreroll/app-updates/testing`, for tests without a phone.

[Unreleased]: https://github.com/FionaPreroll/p2pgamelib/compare/app-updates-v0.2.0...HEAD
[0.2.0]: https://github.com/FionaPreroll/p2pgamelib/compare/app-updates-v0.1.0...app-updates-v0.2.0
[0.1.0]: https://github.com/FionaPreroll/p2pgamelib/releases/tag/app-updates-v0.1.0
