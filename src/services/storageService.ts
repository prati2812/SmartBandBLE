/**
 * storageService.ts
 *
 * Thin, typed wrapper around AsyncStorage.
 * All app-level persistence goes through here so the rest of the
 * codebase never touches raw storage keys directly.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

import { Alarm } from '../types/ble';

// ─── Storage keys ────────────────────────────────────────────────────────────

const KEYS = {
  ALARMS: '@smartband/alarms',
} as const;

// ─── Alarms ──────────────────────────────────────────────────────────────────

/**
 * Persist the full alarm list to AsyncStorage.
 * Call this whenever alarms are created, updated, toggled, or deleted.
 */
export async function saveAlarms(alarms: Alarm[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.ALARMS, JSON.stringify(alarms));
  } catch (error) {
    console.error('[StorageService] Failed to save alarms:', error);
  }
}

/**
 * Load the persisted alarm list from AsyncStorage.
 * Returns an empty array when no data has been stored yet.
 */
export async function loadAlarms(): Promise<Alarm[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.ALARMS);
    if (!raw) {
      return [];
    }
    return JSON.parse(raw) as Alarm[];
  } catch (error) {
    console.error('[StorageService] Failed to load alarms:', error);
    return [];
  }
}

/**
 * Clear all persisted app data (useful for a "factory reset" / logout flow).
 */
export async function clearAllStorage(): Promise<void> {
  try {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  } catch (error) {
    console.error('[StorageService] Failed to clear storage:', error);
  }
}

