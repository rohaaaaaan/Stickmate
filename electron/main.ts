import { app, BrowserWindow, screen, ipcMain, powerMonitor } from 'electron';
import path from 'path';
const os = require('os');

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
    app.quit();
}

let launcherWindow: BrowserWindow | null = null;
let stickmateWindow: BrowserWindow | null = null;

console.log('MAIN PROCESS: STARTING...');

// Create the launcher window
const createLauncherWindow = () => {
    console.log('MAIN PROCESS: Creating Launcher Window');

    launcherWindow = new BrowserWindow({
        width: 350,
        height: 450,
        frame: false,
        transparent: false,
        resizable: false,
        center: true,
        webPreferences: {
            preload: path.join(__dirname, 'launcherPreload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });

    // Load the launcher HTML
    launcherWindow.loadFile(path.join(__dirname, 'launcher.html'));

    launcherWindow.on('closed', () => {
        launcherWindow = null;
    });
};

// Create the stickmate window (fullscreen transparent overlay)
const createStickmateWindow = () => {
    console.log('MAIN PROCESS: Creating Stickmate Window');
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;

    stickmateWindow = new BrowserWindow({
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
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });

    // Determine if we are in dev mode (Vite server running)
    // Use env variable set by concurrently, or check if localhost:5173 is available
    const isDev = process.env.VITE_DEV_SERVER_URL || process.env.npm_lifecycle_event === 'dev:electron';

    if (isDev) {
        stickmateWindow.loadURL('http://localhost:5173');
    } else {
        stickmateWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }

    // Make transparent areas click-through
    stickmateWindow.setIgnoreMouseEvents(true, { forward: true });

    stickmateWindow.on('closed', () => {
        stickmateWindow = null;
    });
};

// App ready handler
app.on('ready', () => {
    createLauncherWindow();
    createStickmateWindow(); // Pre-create but keep hidden

    // Monitor system-wide user activity using powerMonitor
    let isUserActive = true;

    setInterval(() => {
        const idleTime = powerMonitor.getSystemIdleTime();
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
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// IPC: Summon Stickmate
ipcMain.on('summon-stickmate', () => {
    console.log('MAIN PROCESS: Summoning Stickmate');
    if (stickmateWindow && !stickmateWindow.isDestroyed()) {
        stickmateWindow.show();
    }
});

// IPC: Dismiss Stickmate
ipcMain.on('dismiss-stickmate', () => {
    console.log('MAIN PROCESS: Dismissing Stickmate');
    if (stickmateWindow && !stickmateWindow.isDestroyed()) {
        stickmateWindow.hide();
    }
});

// IPC: Quit App
ipcMain.on('quit-app', () => {
    app.quit();
});

// Toggle click-through for hovering over the stickman
ipcMain.on('set-mouse-events', (_event, enable: boolean) => {
    if (stickmateWindow && !stickmateWindow.isDestroyed()) {
        if (enable) {
            stickmateWindow.setIgnoreMouseEvents(false);
        } else {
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

    const sum = (times: any): number => Object.values(times).reduce((a: any, b: any) => a + b, 0) as number;

    cpus.forEach((cpu: any, i: number) => {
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

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createLauncherWindow();
    }
});
