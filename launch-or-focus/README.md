# launch-or-focus

A simple script that can be used to focus an app if it's already running or launch it if it's not. Usually used along with KDE shortcuts to navigate through apps.

For example, I bind `ctrl + 1` to `chromium`.
  - when it's not open, this script will open it
  - if it's already open, this script will bring it to the front and focus it

## Dependencies

- `kdotool` - Required for window searching and activation on KDE Plasma Wayland
- `gtk-launch` - Optional fallback for launching desktop entries

Install kdotool:
```bash
sudo pacman -S kdotool
```

## Installation

1. Make the script executable:
```bash
chmod +x launch-or-focus/script.sh
```

2. Optionally, copy it to a location in your PATH:
```bash
sudo cp launch-or-focus/script.sh /usr/local/bin/launch-or-focus
```

## Usage

```bash
./launch-or-focus/script.sh <class/executable> [args...]
```

The `<class/executable>` parameter serves two purposes:
1. **Window class** to search for among running windows
2. **Command** to execute if no matching window is found

### Behavior

1. First, the script searches for a window with the specified class name
2. If found, it activates (focuses) that window
3. If not found, it attempts to launch the application:
   - Tries to find the executable in PATH and run it directly (with optional args)
   - Falls back to `gtk-launch` for desktop entries (no args support)

### Examples

**Launch or focus Chromium:**
```bash
launch-or-focus chromium
```

**Launch or focus VS Code:**
```bash
launch-or-focus code
```

**Using with KDE Shortcuts:**

In System Settings → Shortcuts → Custom Shortcuts, create a new shortcut:
- **Command:** `/path/to/launch-or-focus/script.sh chromium`
- **Trigger:** Ctrl+1 (or your preferred shortcut)
