# KWin Scripts

Collection of KWin scripts for window management.

## Scripts

### resize-center
Resizes the active window to 95% of the screen size and centers it on the current screen. Works with maximized and fullscreen windows by first restoring them to normal state.

**Default shortcut:** Meta+Ctrl+Z

## Installation

### From Source Directory

Navigate to the kwin-scripts directory and install a script:

```bash
cd /path/to/kwin-scripts
kpackagetool6 --type=KWin/Script -i <script-directory>
```

For example, to install the resize-center script:

```bash
kpackagetool6 --type=KWin/Script -i resize-center
```

### Enable the Script

After installation, enable the script via command line:

```bash
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled true
qdbus6 org.kde.KWin /KWin reconfigure
```

Example for resize-center:

```bash
kwriteconfig6 --file kwinrc --group Plugins --key resize-centerEnabled true
qdbus6 org.kde.KWin /KWin reconfigure
```

Or enable it manually in:
**System Settings → Window Management → KWin Scripts**

**Note:** After installation via GUI, you may need to log out and back in for the script to load properly.

## Updating a Script

If you need to update an installed script, remove the old version, install the new one, and reload:

```bash
rm -rf ~/.local/share/kwin/scripts/<script-id>
kpackagetool6 --type=KWin/Script -i <script-directory>
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled false
qdbus6 org.kde.KWin /KWin reconfigure
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled true
qdbus6 org.kde.KWin /KWin reconfigure
```

Example for resize-center:

```bash
cd /path/to/kwin-scripts
rm -rf ~/.local/share/kwin/scripts/resize-center
kpackagetool6 --type=KWin/Script -i resize-center
kwriteconfig6 --file kwinrc --group Plugins --key resize-centerEnabled false
qdbus6 org.kde.KWin /KWin reconfigure
kwriteconfig6 --file kwinrc --group Plugins --key resize-centerEnabled true
qdbus6 org.kde.KWin /KWin reconfigure
```

**Note:** Some updates may require logging out and back in to take effect properly.

## Uninstalling

### Clean Removal

To completely remove a script:

```bash
rm -rf ~/.local/share/kwin/scripts/<script-id>
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled --delete
qdbus6 org.kde.KWin /KWin reconfigure
```

Example for resize-center:

```bash
rm -rf ~/.local/share/kwin/scripts/resize-center
kwriteconfig6 --file kwinrc --group Plugins --key resize-centerEnabled --delete
qdbus6 org.kde.KWin /KWin reconfigure
```

### Alternative (Using kpackagetool6)

```bash
kpackagetool6 --type=KWin/Script -r <script-id>
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled --delete
qdbus6 org.kde.KWin /KWin reconfigure
```

## Development and Testing

### Quick Reload During Development

When developing scripts, you can test changes without restarting your session:

1. Make changes to your script files
2. Run the reload command:

```bash
cd /path/to/kwin-scripts
rm -rf ~/.local/share/kwin/scripts/<script-id> && \
kpackagetool6 --type=KWin/Script -i <script-directory> && \
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled false && \
qdbus6 org.kde.KWin /KWin reconfigure && \
kwriteconfig6 --file kwinrc --group Plugins --key <script-id>Enabled true && \
qdbus6 org.kde.KWin /KWin reconfigure
```

Example for resize-center:

```bash
cd /path/to/kwin-scripts
rm -rf ~/.local/share/kwin/scripts/resize-center && \
kpackagetool6 --type=KWin/Script -i resize-center && \
kwriteconfig6 --file kwinrc --group Plugins --key resize-centerEnabled false && \
qdbus6 org.kde.KWin /KWin reconfigure && \
kwriteconfig6 --file kwinrc --group Plugins --key resize-centerEnabled true && \
qdbus6 org.kde.KWin /KWin reconfigure
```

**Note:** The reload process usually works, but some changes may require logging out and back in.

### Debugging with Logs

Add `console.log()` statements to your script and view the output:

**View recent logs:**
```bash
journalctl --user -u plasma-kwin_wayland.service --since "1 minute ago" | grep "js:"
```

**Follow logs in real-time:**
```bash
journalctl --user -u plasma-kwin_wayland.service -f | grep "js:"
```

**Check if script loaded:**
```bash
journalctl --user -u plasma-kwin_wayland.service --since "5 minutes ago" | grep "loaded"
```

**Check for errors:**
```bash
journalctl --user -u plasma-kwin_wayland.service --since "5 minutes ago" | grep -i "error"
```

## Customizing Shortcuts

After enabling a script, you can customize its keyboard shortcut in:
**System Settings → Shortcuts → KWin**

Look for the script name (e.g., "Resize window and center") and assign your preferred shortcut.

## Author

Dinesh Pandiyan
