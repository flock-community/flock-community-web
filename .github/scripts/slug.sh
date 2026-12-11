#!/usr/bin/env bash
# Branch name -> URL-safe preview folder name ("feature/New Nav" -> "feature-new-nav").
set -euo pipefail
slug=$(printf '%s' "$1" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9._-]+/-/g; s/^[-.]+|-+$//g')
# never empty (an empty name would target the whole preview folder)
[ -n "$slug" ] || slug="branch-$(printf '%s' "$1" | sha1sum | cut -c1-8)"
printf '%s\n' "$slug"
