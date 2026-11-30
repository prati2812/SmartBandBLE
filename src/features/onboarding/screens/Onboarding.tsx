import React, { useRef, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bluetooth, Radio, Watch } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import GradientBackground from '../../../shared/components/GradientBackground';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import { palette, spacing } from '../../../shared/utils/theme';
import { RootStackParamList } from '../../../shared/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  icon: React.ReactNode;
  kicker: string;
  title: string;
  body: string;
  accentColor: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 'wear',
    icon: <Watch size={52} color={palette.whoopBlue} strokeWidth={1.8} />,
    kicker: 'Step 1 of 3',
    title: 'Wear the band',
    body: 'Slide the LapidVibe band onto your wrist with the vibration motor touching the inside of your wrist — directly against your skin for best haptic response.',
    accentColor: palette.whoopBlue,
  },
  {
    id: 'bluetooth',
    icon: <Bluetooth size={52} color={palette.whoopGreen} strokeWidth={1.8} />,
    kicker: 'Step 2 of 3',
    title: 'Enable Bluetooth',
    body: 'Open your phone settings and turn on Bluetooth. The band advertises as "LapidVibe_Band" and will appear in the scan list within seconds of powering on.',
    accentColor: palette.whoopGreen,
  },
  {
    id: 'connect',
    icon: <Radio size={52} color={palette.amber} strokeWidth={1.8} />,
    kicker: 'Step 3 of 3',
    title: 'Tap Scan & Connect',
    body: 'On the home screen tap "Connect", then press "Scan" to find your band. Tap it in the list to pair. Alarms you create sync instantly over BLE and fire even when your phone is offline.',
    accentColor: palette.amber,
  },
];

export default function Onboarding({ navigation }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]?.index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    },
  ).current;

  const goNext = () => {
    if (activeIndex < slides.length - 1) {
      listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    }
  };

  const finish = async () => {
    await AsyncStorage.setItem('@smartband/onboarding_done', '1');
    navigation.replace('Splash');
  };

  const isLast = activeIndex === slides.length - 1;

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        {/* Skip */}
        <Pressable onPress={finish} style={styles.skipBtn}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>

        {/* Slides */}
        <FlatList
          ref={listRef}
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
          renderItem={({ item }) => (
            <View style={styles.slide}>
              <View
                style={[
                  styles.iconRing,
                  {
                    borderColor: `${item.accentColor}30`,
                    backgroundColor: `${item.accentColor}10`,
                  },
                ]}>
                {item.icon}
              </View>
              <Text style={[styles.kicker, { color: item.accentColor }]}>{item.kicker}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
            </View>
          )}
        />

        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === activeIndex && styles.dotActive,
                i === activeIndex && { backgroundColor: slides[i].accentColor },
              ]}
            />
          ))}
        </View>

        {/* CTA */}
        <View style={styles.ctaBlock}>
          <PrimaryButton
            title={isLast ? "Let's go" : 'Next'}
            onPress={isLast ? finish : goNext}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  skipBtn: {
    alignSelf: 'flex-end',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  skipText: {
    color: palette.textSoft,
    fontSize: 14,
    fontWeight: '600',
  },
  slide: {
    width: SCREEN_WIDTH,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
  },
  iconRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -1,
    textAlign: 'center',
  },
  body: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 320,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: spacing.lg,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  dotActive: {
    width: 24,
  },
  ctaBlock: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
});

