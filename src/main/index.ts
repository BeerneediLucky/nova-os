
import 'dotenv/config'

import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'

let mainWindow: BrowserWindow | null = null

function isTrustedWindow(event: Electron.IpcMainInvokeEvent): boolean {
  return Boolean(
    mainWindow &&
      event.sender === mainWindow.webContents &&
      event.senderFrame === mainWindow.webContents.mainFrame
  )
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  })

  mainWindow.on('ready-to-show', () => mainWindow?.show())

  mainWindow.on('closed', () => {
    mainWindow = null
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('nova:get-app-status', (event): string => {
    if (!isTrustedWindow(event)) {
      throw new Error('Unauthorized IPC sender')
    }

    return 'NOVA OS backend connected'
  })

  ipcMain.handle(
    'nova:ask-sarvam',
    async (event, prompt: unknown): Promise<string> => {
      if (!isTrustedWindow(event)) {
        throw new Error('Unauthorized IPC sender')
      }

      if (typeof prompt !== 'string' || !prompt.trim()) {
        throw new Error('Please enter a question.')
      }

      if (prompt.length > 4000) {
        throw new Error('Your question is too long. Maximum 4000 characters.')
      }

      const apiKey = process.env.SARVAM_API_KEY

      if (!apiKey) {
        throw new Error('Sarvam API key is not configured.')
      }

      const response = await fetch(
        'https://api.sarvam.ai/v2/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-subscription-key': apiKey
          },
          body: JSON.stringify({
            model: 'sarvam-105b',
            messages: [{ role: 'user', content: prompt.trim() }],
            max_tokens: 700
          }),
          signal: AbortSignal.timeout(45000)
        }
      )

      if (!response.ok) {
        throw new Error(
          `Sarvam API request failed (HTTP ${response.status}). Check API access and credits.`
        )
      }

      const data: unknown = await response.json()

      if (
        typeof data !== 'object' ||
        data === null ||
        !('choices' in data) ||
        !Array.isArray(data.choices)
      ) {
        throw new Error('Unexpected response from Sarvam AI.')
      }

      const firstChoice: unknown = data.choices[0]

      if (
        typeof firstChoice !== 'object' ||
        firstChoice === null ||
        !('message' in firstChoice) ||
        typeof firstChoice.message !== 'object' ||
        firstChoice.message === null ||
        !('content' in firstChoice.message) ||
        typeof firstChoice.message.content !== 'string'
      ) {
        throw new Error('Sarvam returned no text response.')
      }

      return firstChoice.message.content
    }
  )

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
