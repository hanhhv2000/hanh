export {};

declare global {
  interface Window {
    electron: {
      rendererReady: () => void;
      onUpdateStatus: (cb: (status: string) => void) => void;
      onUpdateProgress: (cb: (percent: number) => void) => void;
      downloadUpdate: () => void;
      restartApp: () => void;
    };
  }
}