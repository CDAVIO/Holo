<p align="center">
  <img src="assets/icon-512.png" width="112" height="112" alt="Holo icon">
</p>

<h1 align="center">Holo</h1>

<p align="center">
  Swipe on your iPhone. It lands on your Mac.
</p>

<p align="center">
  <a href="https://github.com/CDAVIO/Holo/releases/latest/download/Holo.dmg"><b>Download for Mac</b></a>
  &nbsp;·&nbsp;
  <a href="https://holo-cdav.netlify.app/">Website</a>
  &nbsp;·&nbsp;
  <a href="https://holo-cdav.netlify.app/legal.html">Privacy and License</a>
</p>

<p align="center">
  <img src="assets/hero.png" width="860" alt="Cards swiped on an iPhone landing on a grid of light on a Mac">
</p>

Holo sends photos, videos, files and links from your iPhone or iPad to your Mac with one swipe. They arrive on a grid of light across your screen, ready to arrange, stack, save as a folder or drag into any app.

It is free, it works on your own network, and there is nothing to install on the phone.

## What it does

- **Photos and videos.** Pick one or fifty from your library. Each one flies across and settles on the grid in full quality.
- **Files of any kind.** PDFs, documents, archives, audio. If the Files app can open it, Holo can send it.
- **Links and notes.** Paste an address or type a line of text. Double-click the card on your Mac to open the page.
- **Arrange with your hands.** Throw cards around, pinch on the trackpad to stack them, spread them back out, or gather the lot into one folder in Downloads.
- **Drag into any app.** Pull a card to the edge of the screen and it becomes a real file. Drop it on the Desktop, in Finder, Mail or a chat.
- **Shake to send.** Turn it on in the phone page's Settings and choose left and right, up and down, or both. It is off until you ask for it.
- **Your colour.** Lime by default. Pick one of seven colours or mix your own, and the grid, the glow and the phone page change together.
- **Updates itself.** Choose Check for Updates and Holo downloads the new version, replaces itself and opens again.
- **Nothing to install on the phone.** Scan a code with the Camera and Holo opens in Safari. Add it to your Home Screen to keep it one tap away.

## Install

1. Download [Holo.dmg](https://github.com/CDAVIO/Holo/releases/latest/download/Holo.dmg).
2. Open it and drag Holo to Applications.
3. Open Holo. Its icon appears in the menu bar.

Holo is not yet notarized by Apple, so macOS asks you to confirm the first launch. Open the app once, then go to System Settings, Privacy & Security, and choose Open Anyway. You only do this once.

If you prefer the Terminal, this downloads Holo, installs it in Applications and opens it:

```bash
curl -fsSL https://holo-cdav.netlify.app/install.sh | bash
```

## Use

1. Click the Holo icon in the menu bar and choose Linked Devices.
2. Point your iPhone or iPad camera at the code and tap the link. Both devices need to be on the same Wi-Fi network, or connected through Personal Hotspot.
3. The first time, your Mac asks whether to allow the device, and shows the same four digits as the phone. Choose Allow.
4. Choose photos, videos, files or a link on the phone and swipe up.

Everything you send is saved straight into the Downloads folder on your Mac the moment it arrives, and stays on your Mac. A file whose name is already taken gets a number, so nothing is replaced. You can choose another folder in Settings.

Press Control, Option and H to show or hide the deck at any time.

To open Holo like an app on the phone, tap Share in Safari (on iPhone it can be inside the button with three dots), then View More if it is there, then Add to Home Screen, then Add. Holo shows these steps as soon as your Mac allows the device. The icon opens already connected and ready to send.

### Shake to send

Tap the settings button at the top right of the phone page and choose a direction. Safari only shares the motion sensor over a secure link, so Holo opens one from your Mac. The first time, Safari warns that the connection is not private, because the certificate was made by your own Mac and not by a public authority: choose Show Details, then visit this website, and allow motion when Safari asks. After that, one short movement sends everything in the stack: move the hand down and up once, or, in the up and down modes, flick the top of the phone forward or back. Turn shake on before you add Holo to the Home Screen, so the icon keeps it.

| On the deck | What happens |
| --- | --- |
| Drag a card | Moves it. Let go while moving and it glides. |
| Drag to the edge of the screen | Takes the file out, to drop on the Desktop or in any app. |
| Pinch in or out on the trackpad | Stacks the cards or spreads them out. |
| Double-click, or Return | Opens the file or the link. |
| Right-click | Open, Show in Finder, Copy, Remove from Deck. |
| Command-A, Command-C | Selects every card, copies the selected files. |
| Delete | Removes the selected cards from the deck. The files stay in the folder. |
| Escape | Closes the deck. |

## Security

- **Local only.** There is no account, no server and no cloud. Files go from one device to the other over your own network.
- **A key for every device.** The code only lets a device ask. Once you allow it, the device and your Mac agree on a key of their own (X25519), and everything the phone sends is encrypted with ChaCha20 and signed with HMAC-SHA256.
- **Only your devices.** A new device has to be allowed on your Mac once, with the same four digits on both screens. Linked Devices lists every device you allowed, with the time it was last active, and lets you rename or remove it. Removing a device ends its access at once.
- **A new code whenever you want.** After a new code, the old one is worth nothing. Devices you already allowed have keys of their own and keep working until you remove them.

The page on the phone is loaded from your Mac over your local network without HTTPS. Your files are encrypted before they are sent, but you should still pair only on networks you trust, and check that both screens show the same four digits before you choose Allow. The full notes are on the [Security page](https://holo-cdav.netlify.app/legal.html#security).

## Requirements

- A Mac with macOS 13 Ventura or later, Apple silicon or Intel.
- An iPhone, iPad or iPhone Duo with a current version of Safari.
- Both on the same network: the same Wi-Fi, or the Mac joined to the iPhone’s Personal Hotspot when you travel.

## Questions and feedback

Found a bug? Choose Report a Bug from the Holo icon in the menu bar, or [open an issue](https://github.com/CDAVIO/Holo/issues/new?template=bug_report.md). The form asks for what happened, what you expected, and your versions of Holo, macOS and iOS.

CDAV.IO on [LinkedIn](https://www.linkedin.com/in/cristea-david/), [GitHub](https://github.com/CDAVIO) and [Instagram](https://www.instagram.com/cdav.io/).

## License

Holo is free to download and use, for personal and commercial work. It may not be resold, redistributed or modified. The full terms are in [LICENSE.md](LICENSE.md).

Copyright © 2026 CDAV.IO. Mac, MacBook, iMac, iPhone, iPad and Safari are trademarks of Apple Inc.
