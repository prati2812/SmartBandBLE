import { Device } from 'react-native-ble-plx';
import { create } from 'zustand';

import {
  saveAlarms,
  loadAlarms,
  saveSleepSessions,
  loadSleepSessions,
} from '../shared/services/storageService';
import { Alarm, ConnectionStatus } from '../shared/types/alarm';
import { SleepSession } from '../shared/types/sleep';

interface BLEState {
  scannedDevices: Device[];
  connectedDevice: Device | null;
  connectionStatus: ConnectionStatus;
  batteryLevel: number | null;
  lastSyncedAt: string | null;
  alarms: Alarm[];
  sleepSessions: SleepSession[];
  sleepTargetMin: number;
  pendingPayload: string | null;

  // ── Actions ──────────────────────────────────────────────────────────────
  addOrUpdateScannedDevice: (device: Device) => void;
  clearScannedDevices: () => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setConnectedDevice: (device: Device | null) => void;
  setBatteryLevel: (level: number | null) => void;
  setLastSyncedAt: (value: string | null) => void;
  setPendingPayload: (value: string | null) => void;

  // Alarm mutations — each automatically persists to AsyncStorage
  upsertAlarm: (alarm: Alarm) => void;
  toggleAlarm: (id: string) => void;
  deleteAlarm: (id: string) => void;

  alarmState: 'idle' | 'firing' | 'snoozed';
  activeAlarmId: string | null;

  // ── Actions ──────────────────────────────────────────────────────────────
  setAlarmState: (state: 'idle' | 'firing' | 'snoozed', alarmId?: string) => void;

  // Storage hydration — call once on app start
  hydrateAlarms: () => Promise<void>;
  hydrateSleepSessions: () => Promise<void>;
  addSleepSession: (session: SleepSession) => void;

  hydrateConnectionSnapshot: (snapshot: {
    device: Device;
    batteryLevel: number | null;
    lastSyncedAt: string;
  }) => void;
  resetConnection: () => void;
}

export const useBLEStore = create<BLEState>((set, get) => ({
  scannedDevices: [],
  connectedDevice: null,
  connectionStatus: 'idle',
  batteryLevel: null,
  lastSyncedAt: null,
  alarms: [],
  sleepSessions: [],
  sleepTargetMin: 480,
  pendingPayload: null,
  alarmState: 'idle',
  activeAlarmId: null,

  // ── Scan ─────────────────────────────────────────────────────────────────
  addOrUpdateScannedDevice: (device) =>
    set((state) => {
      const existingIndex = state.scannedDevices.findIndex(
        scanned => scanned.id === device.id,
      );

      if (existingIndex === -1) {
        return {
          scannedDevices: [...state.scannedDevices, device].sort((left, right) => {
            const leftRssi = left.rssi ?? -999;
            const rightRssi = right.rssi ?? -999;
            return rightRssi - leftRssi;
          }),
        };
      }

      const nextDevices = [...state.scannedDevices];
      nextDevices[existingIndex] = device;
      nextDevices.sort((left, right) => (right.rssi ?? -999) - (left.rssi ?? -999));

      return { scannedDevices: nextDevices };
    }),

  clearScannedDevices: () => set({ scannedDevices: [] }),

  // ── Connection ────────────────────────────────────────────────────────────
  setConnectionStatus: status => set({ connectionStatus: status }),
  setConnectedDevice: connectedDevice => set({ connectedDevice }),
  setBatteryLevel: batteryLevel => set({ batteryLevel }),
  setLastSyncedAt: lastSyncedAt => set({ lastSyncedAt }),
  setPendingPayload: pendingPayload => set({ pendingPayload }),

  setAlarmState: (alarmState, alarmId) =>
    set({ alarmState, activeAlarmId: alarmId ?? null }),

  // ── Alarms (with AsyncStorage persistence) ────────────────────────────────
  upsertAlarm: (alarm) => {
    set((state) => {
      const exists = state.alarms.some(item => item.id === alarm.id);
      const nextAlarms = exists
        ? state.alarms.map(item => (item.id === alarm.id ? alarm : item))
        : [alarm, ...state.alarms];
      // fire-and-forget persist
      saveAlarms(nextAlarms);
      return { alarms: nextAlarms };
    });
  },

  toggleAlarm: (id) => {
    set((state) => {
      const nextAlarms = state.alarms.map(alarm =>
        alarm.id === id
          ? { ...alarm, enabled: !alarm.enabled, syncedAt: undefined }
          : alarm,
      );
      saveAlarms(nextAlarms);
      return { alarms: nextAlarms };
    });
  },

  deleteAlarm: (id) => {
    set((state) => {
      const nextAlarms = state.alarms.filter(alarm => alarm.id !== id);
      saveAlarms(nextAlarms);
      return { alarms: nextAlarms };
    });
  },

  // ── Storage hydration ─────────────────────────────────────────────────────
  hydrateAlarms: async () => {
    const persisted = await loadAlarms();
    // Only overwrite if we actually have saved alarms; avoids wiping in-memory
    // alarms that were added before hydration completed (edge case on fast boot).
    if (persisted.length > 0) {
      set({ alarms: persisted });
    }
  },

  hydrateSleepSessions: async () => {
    const persisted = await loadSleepSessions();
    if (persisted.length > 0) {
      set({ sleepSessions: persisted });
    }
  },

  addSleepSession: (session) => {
    set((state) => {
      const filtered = state.sleepSessions.filter(s => s.id !== session.id);
      const nextSessions = [session, ...filtered].slice(0, 90);
      saveSleepSessions(nextSessions);
      return { sleepSessions: nextSessions };
    });
  },

  // ── Connection snapshot ───────────────────────────────────────────────────
  hydrateConnectionSnapshot: ({ device, batteryLevel, lastSyncedAt }) =>
    set({
      connectedDevice: device,
      batteryLevel,
      lastSyncedAt,
      connectionStatus: 'connected',
    }),

  resetConnection: () =>
    set({
      connectedDevice: null,
      connectionStatus: 'idle',
      batteryLevel: null,
      lastSyncedAt: null,
      pendingPayload: null,
    }),
}));
