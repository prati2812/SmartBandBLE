import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Svg, { Circle, Path } from 'react-native-svg';

import BLELoader from '../../band/components/BLELoader';
import GradientBackground from '../../../shared/components/GradientBackground';
import { useBLEStore } from '../../../store/useBLEStore';
import { RootStackParamList } from '../../../shared/types/navigation';
import { palette, spacing } from '../../../shared/utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function Splash({ navigation }: Props) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);
  const scale = useSharedValue(0.92);
  const hydrateAlarms = useBLEStore(state => state.hydrateAlarms);
  const hydrateSleepSessions = useBLEStore(state => state.hydrateSleepSessions);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) });
    translateY.value = withTiming(0, { duration: 900, easing: Easing.out(Easing.quad) });
    scale.value = withRepeat(withTiming(1.02, { duration: 1800 }), -1, true);

    // Load persisted alarms and sleep sessions from AsyncStorage while splash plays
    hydrateAlarms();
    hydrateSleepSessions();

    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 2200);

    return () => clearTimeout(timer);
  }, [navigation, opacity, scale, translateY, hydrateAlarms, hydrateSleepSessions]);

  const heroStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Animated.View style={[styles.hero, heroStyle]}>
          <Svg width="128" height="128" viewBox="0 0 128 128" fill="none">
            <Circle
              cx="64"
              cy="64"
              r="48"
              stroke="rgba(0,119,255,0.18)"
              strokeWidth="10"
              fill="none"
            />

            <Path
              d="M64 16 A48 48 0 1 1 64 112"
              stroke={palette.whoopBlue}
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />

            <Circle
              cx="64"
              cy="64"
              r="18"
              fill={palette.bgElevated}
              stroke={palette.whoopBlue}
              strokeWidth="3"
            />
          </Svg>
          <Text style={styles.brand}>Smart Band</Text>
          <Text style={styles.subtitle}>Premium wearable control for life</Text>
        </Animated.View>

        <View style={styles.loaderBlock}>
          <BLELoader size={150} isScanning />
          <Text style={styles.loaderText}>Establishing companion environment</Text>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 72,
  },
  hero: {
    marginTop: 60,
    alignItems: 'center',
  },
  brand: {
    marginTop: spacing.xl,
    color: palette.text,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  subtitle: {
    marginTop: spacing.sm,
    color: palette.textMuted,
    fontSize: 15,
    textAlign: 'center',
  },
  loaderBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    color: palette.textSoft,
    letterSpacing: 1,
    fontSize: 11,
  },
});

