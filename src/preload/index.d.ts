
export {}

declare global {
  interface Window {
    nova?: {
      getAppStatus: () => Promise<string>
      askSarvam: (prompt: string) => Promise<string>
    }
  }
}
