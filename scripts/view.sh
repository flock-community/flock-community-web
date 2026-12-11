#!/bin/sh
# Downscale a (compare) screenshot for quick viewing: scripts/view.sh <png> [maxSize] [out]
sips -Z "${2:-1800}" "$1" --out "${3:-/tmp/view.png}" >/dev/null && echo "${3:-/tmp/view.png}"
