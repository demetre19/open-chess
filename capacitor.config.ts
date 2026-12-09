import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.openchess.app',
  appName: 'Learn Chess Free',
  webDir: 'dist',
  backgroundColor: '#302e2b',
  plugins: {
    SplashScreen: { launchAutoHide: true, backgroundColor: '#302e2b', showSpinner: false },
  },
}

export default config
