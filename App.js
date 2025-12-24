import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './app/navigation/RootNavigator';
import AnimatedSplash from './app/components/AnimatedSplash';

export default function App() {
  const [isSplashFinished, setIsSplashFinished] = React.useState(false);

  const handleSplashFinish = () => {
    setIsSplashFinished(true);
  };

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      {isSplashFinished ? <RootNavigator /> : <AnimatedSplash onFinish={handleSplashFinish} />}
    </NavigationContainer>
  );
}
