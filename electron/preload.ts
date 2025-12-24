import { contextBridge, ipcRenderer } from 'electron';

interface UserActivityData {
    isActive: boolean;
    idleTime: number;
    justBecameActive: boolean;
    justBecameIdle: boolean;
}

contextBridge.exposeInMainWorld('electronAPI', {
    // Add IPC methods here if needed, e.g. for window controls
    quit: () => ipcRenderer.send('quit-app'),
    onCpuUpdate: (callback: (load: number) => void) => ipcRenderer.on('cpu-update', (_event, load) => callback(load)),
    // Window dragging
    startDrag: () => ipcRenderer.send('start-drag'),
    moveDrag: (deltaX: number, deltaY: number) => ipcRenderer.send('move-drag', deltaX, deltaY),
    // Click-through toggle
    setMouseEvents: (enable: boolean) => ipcRenderer.send('set-mouse-events', enable),
    // User activity detection from powerMonitor
    onUserActivity: (callback: (data: UserActivityData) => void) => {
        ipcRenderer.on('user-activity', (_event, data) => callback(data));
    },
});
