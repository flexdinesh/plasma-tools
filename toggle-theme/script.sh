#!/bin/bash

# Default themes
THEME1="${1:-BreezeLight}"
THEME2="${2:-BreezeDark}"

# Get current theme
current=$(kreadconfig6 --file kdeglobals --group General --key ColorScheme)

if [[ "$current" == "$THEME1" ]]; then
  plasma-apply-colorscheme "$THEME2"
else
  plasma-apply-colorscheme "$THEME1"
fi
