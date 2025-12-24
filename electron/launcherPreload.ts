import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
    summonStickmate: () => ipcRenderer.send('summon-stickmate'),
    dismissStickmate: () => ipcRenderer.send('dismiss-stickmate'),
    quit: () => ipcRenderer.send('quit-app'),
});
