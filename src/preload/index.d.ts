export {}

declare global {
  interface Window {
    nova?: {
      getAppStatus: () => Promise<string>
    }
  }
}
