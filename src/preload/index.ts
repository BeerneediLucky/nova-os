import { contextBridge, ipcRenderer } from 'electron'

const novaAPI = {
  getAppStatus: (): Promise<string> => ipcRenderer.invoke('nova:get-app-status')
}

contextBridge.exposeInMainWorld('nova', novaAPI)