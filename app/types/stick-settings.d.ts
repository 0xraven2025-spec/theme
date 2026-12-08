import '@salla.sa/twilight-theme-engine/types';

declare module '@salla.sa/twilight-theme-engine/types' {
  interface ThemeSettings {
    [id: `stick_${string}`]: string | null | undefined;
  }
}
