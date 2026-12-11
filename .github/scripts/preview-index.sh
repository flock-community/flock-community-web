#!/usr/bin/env bash
# Write <dir>/index.html: a (noindex) list of the published branch previews.
set -euo pipefail
dir=$1
{
  echo '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">'
  echo '<meta name="viewport" content="width=device-width, initial-scale=1"><title>Branch previews</title>'
  echo '<style>body{font:16px/1.5 system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1rem}</style></head><body>'
  echo '<h1>Branch previews</h1><ul>'
  for d in "$dir"/preview/*/; do
    [ -d "$d" ] || continue
    name=$(basename "$d")
    echo "<li><a href=\"preview/$name/\">$name</a></li>"
  done
  echo '</ul></body></html>'
} > "$dir/index.html"
