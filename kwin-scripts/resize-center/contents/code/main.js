// Resize window and center it
function resizeAndCenterWindow() {
    var client = workspace.activeWindow;
    if (!client) {
        return;
    }

    // Get the current screen geometry
    var screenGeometry = workspace.clientArea(KWin.MaximizeArea, workspace.activeScreen, workspace.currentDesktop);

    // Calculate window dimensions
    var newWidth = Math.floor(screenGeometry.width * 0.95);
    var newHeight = Math.floor(screenGeometry.height * 0.95);

    // Calculate centered position
    var newX = screenGeometry.x + Math.floor((screenGeometry.width - newWidth) / 2);
    var newY = screenGeometry.y + Math.floor((screenGeometry.height - newHeight) / 2);

    // Unmaximize and unfullscreen if needed
    if (client.fullScreen) {
        client.fullScreen = false;
    }
    if (client.maximized) {
        client.maximized = false;
    }

    // Apply new geometry - use frameGeometry for Wayland compatibility
    client.frameGeometry = {
        x: newX,
        y: newY,
        width: newWidth,
        height: newHeight
    };
}

// Register keyboard shortcut
registerShortcut("ResizeAndCenter", "Resize window and center", "Meta+Ctrl+Z", resizeAndCenterWindow);
