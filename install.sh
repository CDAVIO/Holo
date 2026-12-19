#!/bin/bash
# Installs Holo for Mac: downloads the latest release, copies it to Applications and opens it.
#
#   curl -fsSL https://holo-cdav.netlify.app/install.sh | bash
#
# HOLO_DIR=<folder> installs somewhere else. HOLO_OPEN=0 skips opening the app.
set -euo pipefail

URL="https://github.com/CDAVIO/Holo/releases/latest/download/Holo.dmg"

if [ "$(uname -s)" != "Darwin" ]; then
  echo "Holo runs on macOS only." >&2
  exit 1
fi

MAJOR="$(sw_vers -productVersion | cut -d. -f1)"
if [ "$MAJOR" -lt 13 ]; then
  echo "Holo needs macOS 13 or later. This Mac runs macOS $(sw_vers -productVersion)." >&2
  exit 1
fi

DEST="${HOLO_DIR:-/Applications}"
if [ ! -d "$DEST" ] || [ ! -w "$DEST" ]; then
  if [ -n "${HOLO_DIR:-}" ]; then
    echo "The folder $DEST does not exist or cannot be written to." >&2
    exit 1
  fi
  DEST="$HOME/Applications"
  mkdir -p "$DEST"
fi

WORK="$(mktemp -d)"
MOUNT="$WORK/volume"
cleanup() {
  if [ -d "$MOUNT/Holo.app" ]; then hdiutil detach "$MOUNT" -quiet >/dev/null 2>&1 || true; fi
  rm -rf "$WORK"
}
trap cleanup EXIT

echo "Downloading Holo..."
curl -fL --progress-bar "$URL" -o "$WORK/Holo.dmg"

mkdir "$MOUNT"
hdiutil attach "$WORK/Holo.dmg" -nobrowse -readonly -mountpoint "$MOUNT" >/dev/null 2>&1

if [ ! -d "$MOUNT/Holo.app" ]; then
  echo "The download does not contain Holo. Please try again later." >&2
  exit 1
fi

if [ "$DEST" = "/Applications" ] || [ "$DEST" = "$HOME/Applications" ]; then
  pkill -x Holo >/dev/null 2>&1 || true
fi

echo "Installing in $DEST..."
rm -rf "$DEST/Holo.app"
ditto "$MOUNT/Holo.app" "$DEST/Holo.app"

if [ "${HOLO_OPEN:-1}" != "0" ]; then
  open "$DEST/Holo.app"
  echo "Holo is running. Look for its icon in the menu bar, then scan the code with your iPhone or iPad."
else
  echo "Holo is installed in $DEST."
fi
