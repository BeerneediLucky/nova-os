
import { contextBridge, ipcRenderer } from 'electron'

const novaAPI = {
  getAppStatus: (): Promise<string> => ipcRenderer.invoke('nova:get-app-status'),

  askSarvam: (prompt: string): Promise<string> =>
    ipcRenderer.invoke('nova:ask-sarvam', prompt)
}

contextBridge.exposeInMainWorld('nova', novaAPI)
