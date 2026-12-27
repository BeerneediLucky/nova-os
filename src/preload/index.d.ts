import { ElectronAPI } from '@electron-toolkit/preload'

interface Window {
  nova: {
    getAppStatus: () => Promise<string>
  }
}