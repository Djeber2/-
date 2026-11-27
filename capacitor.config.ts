interface CapacitorAppConfig {
  appId: string;
  appName: string;
  webDir: string;
  server?: {
    androidScheme?: string;
  };
  plugins?: {
    SplashScreen?: {
      launchShowDuration?: number;
      backgroundColor?: string;
      showSpinner?: boolean;
      spinnerColor?: string;
      androidSplashResourceName?: string;
    };
    StatusBar?: {
      style?: string;
      backgroundColor?: string;
    };
  };
}

const config: CapacitorAppConfig = {
  appId: 'com.goldenbet.app',
  appName: '『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#530a77',
      showSpinner: true,
      spinnerColor: '#FFFFFF',
      androidSplashResourceName: 'splash',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#530a77',
    },
  },
};

export default config;
