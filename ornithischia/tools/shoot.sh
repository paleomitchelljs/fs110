#!/bin/bash
# Screenshot slides headless: tools/shoot.sh OUTDIR L2/4.1 L2/5 ...
# Needs Google Chrome. Each name is the address hash: level/segment.build.
# Six at a time, each with its own throwaway profile (parallel runs sharing one profile
# queue behind its lock). Google Fonts is mapped away and background networking is off,
# because waiting on those is what makes a headless shot slow.
OUT=$1; shift; mkdir -p "$OUT"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
shoot() {
  local P; P=$(mktemp -d)
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
    --no-first-run --no-default-browser-check --disable-background-networking --disable-component-update --disable-sync --disable-extensions \
    --host-resolver-rules="MAP fonts.googleapis.com 127.0.0.1, MAP fonts.gstatic.com 127.0.0.1" \
    --user-data-dir="$P" --window-size=1600,900 --virtual-time-budget=4000 \
    --screenshot="$OUT/${1//\//_}.png" "file://$HERE/index.html#$1" >/dev/null 2>&1
  rm -rf "$P"
}
export -f shoot; export OUT HERE
printf '%s\n' "$@" | xargs -P 6 -I{} bash -c 'shoot "$1"' _ {}
