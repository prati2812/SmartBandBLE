import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Onboarding } from '../features/onboarding';
import { Splash } from '../features/splash';
import { Home } from '../features/home';
import { AlarmSetup, AlarmFired } from '../features/alarm';
import Scan from '../features/band/screens/Scan';
import { navigationRef } from './navigationRef';
import { RootStackParamList } from '../shared/types/navigation';
import { useBLEStore } from '../store/useBLEStore';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('@smartband/onboarding_done').then(val => {
      setInitialRoute(val ? 'Splash' : 'Onboarding');
    });
  }, []);

  // Whenever the alarm is firing (including when the app is opened while firing),
  // surface the full-screen AlarmFired screen. Leave it when the alarm stops.
  useEffect(() => {
    const goToAlarmFired = () => {
      const current = navigationRef.current?.getCurrentRoute()?.name;
      if (current !== 'AlarmFired') {
        navigationRef.current?.navigate('AlarmFired');
      }
    };

    const leaveAlarmFired = () => {
      navigationRef.current?.goBack();
    };

    if (useBLEStore.getState().alarmState === 'firing') {
      goToAlarmFired();
    }

    const unsubscribe = useBLEStore.subscribe((state, prevState) => {
      const alarmState = state.alarmState;
      const prevAlarmState = prevState.alarmState;
      if (alarmState !== prevAlarmState) {
        if (alarmState === 'firing') {
          goToAlarmFired();
        } else if (alarmState === 'idle' || alarmState === 'snoozed') {
          leaveAlarmFired();
        }
      }
    });
    return unsubscribe;
  }, []);

  if (!initialRoute) {
    return null;
  }

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerShown: false,
        animation: 'fade_from_bottom',
        contentStyle: { backgroundColor: '#000000' },
      }}>
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Scan" component={Scan} />
      <Stack.Screen name="AlarmSetup" component={AlarmSetup} />
      <Stack.Screen name="AlarmFired" component={AlarmFired} />
    </Stack.Navigator>
  );
}
