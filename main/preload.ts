import { contextBridge, ipcRenderer, IpcRendererEvent } from "electron";

type ValidChannels = 'channel1' | 'channel2'; // Define valid channel names
type CallbackFunction = (event: IpcRendererEvent, ...args: any[]) => void;

contextBridge.exposeInMainWorld("electronAPI", {
  on: (channel: ValidChannels, callback: CallbackFunction) => {
    ipcRenderer.on(channel, callback);
  },
  send: (channel: ValidChannels, args: unknown) => {
    ipcRenderer.send(channel, args);
  }
});
