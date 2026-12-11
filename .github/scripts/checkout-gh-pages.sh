#!/usr/bin/env bash
# Clone the gh-pages branch into <dir>, creating it as an empty orphan branch if needed.
set -euo pipefail
dir=$1
url=$(git remote get-url origin)
auth=$(git config --get-regexp '^http\..*\.extraheader$' | head -1 | cut -d' ' -f2- || true)
if git ls-remote --exit-code --heads origin gh-pages >/dev/null; then
  git -c http.extraheader="$auth" clone -q --depth 1 --branch gh-pages "$url" "$dir"
else
  mkdir -p "$dir" && git -C "$dir" init -q -b gh-pages && git -C "$dir" remote add origin "$url"
fi
git -C "$dir" config http.extraheader "$auth"
git -C "$dir" config user.name "github-actions[bot]"
git -C "$dir" config user.email "41898282+github-actions[bot]@users.noreply.github.com"
touch "$dir/.nojekyll" # serve files as-is, no Jekyll processing
