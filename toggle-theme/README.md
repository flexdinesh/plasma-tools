# toggle-theme

A simple script to toggle between light and dark themes in KDE Plasma.

## Description

Toggles between BreezeLight and BreezeDark color schemes. If the current theme is BreezeLight, it switches to BreezeDark, and vice versa.

## Installation

1. Make the script executable:
```bash
chmod +x toggle-theme/script.sh
```

2. Optionally, copy it to a location in your PATH:
```bash
sudo cp toggle-theme/script.sh /usr/local/bin/toggle-theme
```

## Usage

```bash
./toggle-theme/script.sh [theme1] [theme2]
```

**Arguments:**
- `theme1` (optional): First theme name (default: BreezeLight)
- `theme2` (optional): Second theme name (default: BreezeDark)

**Examples:**

Toggle between default themes (BreezeLight and BreezeDark):
```bash
./toggle-theme/script.sh
```

Toggle between custom themes:
```bash
./toggle-theme/script.sh MyLightTheme MyDarkTheme
```

**Using with KDE Shortcuts:**

In System Settings → Shortcuts → Custom Shortcuts, create a new shortcut:
- **Command:** `/path/to/toggle-theme/script.sh` (or with custom themes: `/path/to/toggle-theme/script.sh Theme1 Theme2`)
- **Trigger:** Your preferred shortcut (e.g., Meta+T)
