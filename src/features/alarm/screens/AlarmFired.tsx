import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { BellRing } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { bleService } from '../../band/services/bleService';
import { useBLEStore } from '../../../store/useBLEStore';
import { palette, radii, spacing } from '../../../shared/utils/theme';
import { RootStackParamList } from '../../../shared/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'AlarmFired'>;

export default function AlarmFired({ navigation }: Props) {
  const alarmState = useBLEStore(state => state.alarmState);
  const activeAlarmId = useBLEStore(state => state.activeAlarmId);
  const alarms = useBLEStore(state => state.alarms);
  const setAlarmState = useBLEStore(state => state.setAlarmState);

  const pulseAnim = useRef(new Animated.Value(1)).current;

  const visible = alarmState === 'firing' || alarmState === 'snoozed';
  const isFiring = alarmState === 'firing';

  const activeAlarm = alarms.find(a => a.id === activeAlarmId) ?? null;

  useEffect(() => {
    if (!visible) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 600, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [visible, pulseAnim]);

  useEffect(() => {
    if (alarmState === 'idle' || alarmState === 'snoozed') {
      navigation.goBack();
    }
  }, [alarmState, navigation]);

  const handleDismiss = async () => {
    const device = useBLEStore.getState().connectedDevice;
    if (device) {
      try {
        await bleService.sendRawCommand({ cmd: 'dismiss_alarm' });
      } catch {}
    }
    setAlarmState('idle');
  };

  const handleSnooze = async () => {
    const device = useBLEStore.getState().connectedDevice;
    if (device) {
      try {
        await bleService.sendRawCommand({ cmd: 'snooze_alarm' });
      } catch {}
    }
    setAlarmState('snoozed');
  };

  if (!visible) return null;

  return (
    <View style={styles.container}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Animated ring */}
          <Animated.View style={[styles.ring, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.ringInner}>
              <BellRing
                size={34}
                color={isFiring ? palette.whoopGreen : palette.amber}
                strokeWidth={1.8}
              />
            </View>
          </Animated.View>

          <Text style={styles.kicker}>
            {isFiring ? 'ALARM FIRING' : 'ALARM SNOOZED'}
          </Text>
          <Text style={styles.time}>
            {activeAlarm?.time ?? '--:--'}
          </Text>
          {activeAlarm && (
            <Text style={styles.pattern}>
              {activeAlarm.pattern.replace('_', ' ')} · {activeAlarm.intensity}% intensity
            </Text>
          )}

          <View style={styles.actions}>
            {isFiring && activeAlarm && activeAlarm.snooze > 0 && (
              <Pressable
                onPress={handleSnooze}
                style={({ pressed }) => [styles.snoozeBtn, pressed && styles.pressed]}>
                <Text style={styles.snoozeBtnText}>Snooze {activeAlarm.snooze} min</Text>
              </Pressable>
            )}
            <Pressable
              onPress={handleDismiss}
              style={({ pressed }) => [styles.dismissBtn, pressed && styles.pressed]}>
              <Text style={styles.dismissBtnText}>Dismiss</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  card: {
    width: '100%',
    backgroundColor: '#111113',
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  ring: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(0, 230, 118, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  ringInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0, 230, 118, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  kicker: {
    color: palette.whoopGreen,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  time: {
    color: palette.text,
    fontSize: 56,
    fontWeight: '900',
    letterSpacing: -2,
    lineHeight: 60,
  },
  pattern: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '500',
    textTransform: 'capitalize',
    marginBottom: spacing.sm,
  },
  actions: {
    width: '100%',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  snoozeBtn: {
    height: 52,
    borderRadius: radii.md,
    backgroundColor: 'rgba(255,171,0,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,171,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  snoozeBtnText: {
    color: palette.amber,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  dismissBtn: {
    height: 52,
    borderRadius: radii.md,
    backgroundColor: palette.whoopBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dismissBtnText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pressed: { opacity: 0.78 },
});
