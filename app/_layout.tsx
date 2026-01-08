import { SplashScreen, Stack } from 'expo-router';
import { useCallback, useEffect } from 'react';
import * as Font from 'expo-font';
import * as SplashScreenExpo from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import * as Linking from 'expo-linking';
import LinkRunner from 'linkrunner-sdk';

SplashScreenExpo.preventAutoHideAsync();

export const unstable_settings = {
  // Ensure that reloading on `/modal` displays immediately and prevents flicker.
  initialRouteName: '(tabs)',
};

function Layout() {
  const [isLoaded, error] = useFonts({
    SpaceGroteskBold: require('../assets/fonts/SpaceGrotesk-Bold.ttf'),
    SpaceGroteskLight: require('../assets/fonts/SpaceGrotesk-Light.ttf'),
    SpaceGroteskMedium: require('../assets/fonts/SpaceGrotesk-Medium.ttf'),
    SpaceGroteskRegular: require('../assets/fonts/SpaceGrotesk-Regular.ttf'),
    SpaceGroteskSemiBold: require('../assets/fonts/SpaceGrotesk-SemiBold.ttf'),
  });

  useEffect(() => {
    async function prepare() {
      try {
        // Pre-load fonts, add any other async tasks here
        await Font.loadAsync({
          SpaceGroteskBold: require('../assets/fonts/SpaceGrotesk-Bold.ttf'),
          SpaceGroteskLight: require('../assets/fonts/SpaceGrotesk-Light.ttf'),
          SpaceGroteskMedium: require('../assets/fonts/SpaceGrotesk-Medium.ttf'),
          SpaceGroteskRegular: require('../assets/fonts/SpaceGrotesk-Regular.ttf'),
          SpaceGroteskSemiBold: require('../assets/fonts/SpaceGrotesk-SemiBold.ttf'),
        });
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the application to render after the loading is complete
        SplashScreenExpo.hideAsync();
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    // Initialize LinkRunner SDK
    const initializeLinkRunner = async () => {
      try {
        await LinkRunner.init({
          apiKey: 'lr_535f98abb57c5c70e88f2700e54771818be9d36aaabdb38f0a81903e065f3f31',
          debug: __DEV__, // Enable debug logs in development
        });
        console.log('LinkRunner SDK initialized');

        // Handle initial deep link
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          LinkRunner.handleDeepLink(initialUrl);
        }
      } catch (error) {
        console.error('Failed to initialize LinkRunner SDK', error);
      }
    };

    initializeLinkRunner();

    // Subscribe to incoming links
    const linkingSubscription = Linking.addEventListener('url', (event) => {
      LinkRunner.handleDeepLink(event.url);
    });

    return () => {
      linkingSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      SplashScreenExpo.hideAsync();
    }
  }, [isLoaded]);

  if (!isLoaded) {
    return null;
  }

  return (
    <>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
      <Stack />
    </>
  );
}

export default Layout;
