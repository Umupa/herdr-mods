#!/bin/sh
# Copies this folder's mods into Herdr, which reloads them. A symlink loads the code but not the icons.
cd "$(dirname "$0")" || exit 1
dest="${HERDR_APP_HOME:-$HOME/.config/herdr-app}/mods"
for mod in mods/*/; do
  name=$(basename "$mod")
  rsync -a --delete --exclude gpui-kit.d.ts --exclude herdr.d.ts --exclude jsconfig.json "$mod" "$dest/$name/"
done
