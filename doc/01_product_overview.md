# LapidVibe — Product Overview

## What We Are Building

A **silent haptic alarm wristband** that connects to your phone via Bluetooth and wakes only the wearer through vibration — no sound, no disturbance to partners or roommates.

The band is configured entirely from a React Native app: set alarm time, vibration intensity, pattern, repeat days, snooze duration, and a smart wake window that fires at the lightest point in your sleep cycle.

---

## Current State (Breadboard Stage)

| Layer | Status |
|---|---|
| MCU | ESP32-C3 on breadboard |
| Motor | GPIO4 → PWM vibration motor module |
| Firmware | v1.3.3 — working, NimBLE v2.5 |
| App | React Native — working, BLE scan/connect/sync |
| Storage | NVS flash (firmware) + AsyncStorage (app) |
| Enclosure | None yet — breadboard only |

---

## Core Features (Working Today)

- Up to 10 alarms stored on-device, survive power loss
- 4 vibration patterns: Normal · Gentle · Heavy Sleeper · Escalating
- Intensity control 0–100% (PWM)
- Snooze state machine (non-blocking)
- BLE command set: `set_alarm`, `sync_alarms`, `sync_time`, `dismiss_alarm`, `snooze_alarm`, `test_vibration`, `reset_device`
- Real-time telemetry push every 10s: battery, alarm state, current time
- Smart Wake Window UI in app (sensor hardware not yet added)
- AlarmFiredModal with Dismiss / Snooze CTAs
- Onboarding flow (3 screens, AsyncStorage gate)
- Sleep session data model and dashboard (ready for real accelerometer data)

---

## The Problem We Solve

> A phone alarm wakes everyone in the room. A loud alarm is jarring and spikes cortisol. Partners, roommates, and newborns get disturbed.

LapidVibe delivers a wake signal **only to the wearer's wrist**, silently, at the optimal moment in their sleep cycle.

---

## One-Line Pitch

> *LapidVibe wakes only you — silently, through vibration on your wrist — at the lightest point in your sleep cycle, configured entirely from your phone.*
