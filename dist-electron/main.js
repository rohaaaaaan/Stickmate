"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const os = require('os');
// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
    electron_1.app.quit();
}
let launcherWindow = null;
let stickmateWindow = null;
console.log('MAIN PROCESS: STARTING...');
// Create the launcher window
const createLauncherWindow = () => {
    console.log('MAIN PROCESS: Creating Launcher Window');
    launcherWindow = new electron_1.BrowserWindow({
        width: 350,
        height: 450,
        frame: false,
        transparent: false,
        resizable: false,
        center: true,
        webPreferences: {
            preload: path_1.default.join(__dirname, 'launcherPreload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });
    // Load the launcher HTML
    launcherWindow.loadFile(path_1.default.join(__dirname, 'launcher.html'));
    launcherWindow.on('closed', () => {
        launcherWindow = null;
    });
};
// Create the stickmate window (fullscreen transparent overlay)
const createStickmateWindow = () => {
    console.log('MAIN PROCESS: Creating Stickmate Window');
    const { width, height } = electron_1.screen.getPrimaryDisplay().workAreaSize;
    stickmateWindow = new electron_1.BrowserWindow({
        width: width,
        height: height,
        x: 0,
        y: 0,
        frame: false,
        transparent: true,
        alwaysOnTop: true,
        resizable: false,
        skipTaskbar: true,
        show: false, // Start hidden
        webPreferences: {
            preload: path_1.default.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });
    // Determine if we are in dev mode (Vite server running)
    // Use env variable set by concurrently, or check if localhost:5173 is available
    const isDev = process.env.VITE_DEV_SERVER_URL || process.env.npm_lifecycle_event === 'dev:electron';
    if (isDev) {
        stickmateWindow.loadURL('http://localhost:5173');
    }
    else {
        stickmateWindow.loadFile(path_1.default.join(__dirname, '../dist/index.html'));
    }
    // Make transparent areas click-through
    stickmateWindow.setIgnoreMouseEvents(true, { forward: true });
    stickmateWindow.on('closed', () => {
        stickmateWindow = null;
    });
};
// App ready handler
electron_1.app.on('ready', () => {
    createLauncherWindow();
    createStickmateWindow(); // Pre-create but keep hidden
    // Monitor system-wide user activity using powerMonitor
    let isUserActive = true;
    setInterval(() => {
        const idleTime = electron_1.powerMonitor.getSystemIdleTime();
        const wasActive = isUserActive;
        isUserActive = idleTime < 2;
        // Send activity state to stickmate window if visible
        if (stickmateWindow && !stickmateWindow.isDestroyed() && stickmateWindow.isVisible()) {
            stickmateWindow.webContents.send('user-activity', {
                isActive: isUserActive,
                idleTime: idleTime,
                justBecameActive: !wasActive && isUserActive,
                justBecameIdle: wasActive && !isUserActive,
            });
        }
    }, 500);
});
// Quit when all windows are closed, except on macOS.
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        electron_1.app.quit();
    }
});
// IPC: Summon Stickmate
electron_1.ipcMain.on('summon-stickmate', () => {
    console.log('MAIN PROCESS: Summoning Stickmate');
    if (stickmateWindow && !stickmateWindow.isDestroyed()) {
        stickmateWindow.show();
    }
});
// IPC: Dismiss Stickmate
electron_1.ipcMain.on('dismiss-stickmate', () => {
    console.log('MAIN PROCESS: Dismissing Stickmate');
    if (stickmateWindow && !stickmateWindow.isDestroyed()) {
        stickmateWindow.hide();
    }
});
// IPC: Quit App
electron_1.ipcMain.on('quit-app', () => {
    electron_1.app.quit();
});
// Toggle click-through for hovering over the stickman
electron_1.ipcMain.on('set-mouse-events', (_event, enable) => {
    if (stickmateWindow && !stickmateWindow.isDestroyed()) {
        if (enable) {
            stickmateWindow.setIgnoreMouseEvents(false);
        }
        else {
            stickmateWindow.setIgnoreMouseEvents(true, { forward: true });
        }
    }
});
// Helper for CPU calculation
let previousCpus = os.cpus();
const getCpuUsage = () => {
    const cpus = os.cpus();
    let idle = 0;
    let total = 0;
    let prevIdle = 0;
    let prevTotal = 0;
    const sum = (times) => Object.values(times).reduce((a, b) => a + b, 0);
    cpus.forEach((cpu, i) => {
        const currentTotal = sum(cpu.times);
        const currentIdle = cpu.times.idle;
        const prevCpu = previousCpus[i];
        const prevCpuTotal = sum(prevCpu.times);
        const prevCpuIdle = prevCpu.times.idle;
        total += (currentTotal - prevCpuTotal);
        idle += (currentIdle - prevCpuIdle);
    });
    previousCpus = cpus;
    return total === 0 ? 0 : 1 - (idle / total);
};
// CPU polling
setInterval(() => {
    if (stickmateWindow && !stickmateWindow.isDestroyed() && stickmateWindow.isVisible()) {
        const load = getCpuUsage();
        stickmateWindow.webContents.send('cpu-update', load);
    }
}, 2000);
electron_1.app.on('activate', () => {
    if (electron_1.BrowserWindow.getAllWindows().length === 0) {
        createLauncherWindow();
    }
});
