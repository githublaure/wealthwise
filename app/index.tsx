import React, { useState } from 'react';
import { View } from 'react-native';
import { Redirect } from 'expo-router';
import SplashScreen from '@/components/SplashScreen';

export default function Index() {
  const [showSplash, setShowSplash] = useState(true);

  if (!showSplash) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <View style={{ flex: 1 }}>
      <SplashScreen onFinish={() => setShowSplash(false)} />
    </View>
  );
}
