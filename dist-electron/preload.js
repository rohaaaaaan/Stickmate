"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    // Add IPC methods here if needed, e.g. for window controls
    quit: () => electron_1.ipcRenderer.send('quit-app'),
    onCpuUpdate: (callback) => electron_1.ipcRenderer.on('cpu-update', (_event, load) => callback(load)),
    // Window dragging
    startDrag: () => electron_1.ipcRenderer.send('start-drag'),
    moveDrag: (deltaX, deltaY) => electron_1.ipcRenderer.send('move-drag', deltaX, deltaY),
    // Click-through toggle
    setMouseEvents: (enable) => electron_1.ipcRenderer.send('set-mouse-events', enable),
    // User activity detection from powerMonitor
    onUserActivity: (callback) => {
        electron_1.ipcRenderer.on('user-activity', (_event, data) => callback(data));
    },
});
