# Product Roadmap

## Hardware Milestones

### Milestone 1 — Working Prototype (Now → Week 4)
- [x] ESP32-C3 BLE firmware v1.3.3
- [x] PWM motor control
- [x] React Native app BLE connect + alarm sync
- [ ] Add MPU-6050 (I2C accelerometer) to breadboard
- [ ] Real ADC battery read (voltage divider on GPIO0)
- [ ] Validate sleep movement detection algorithm on breadboard

### Milestone 2 — PCB v1 (Week 4–10)
- [ ] Schematic: ESP32-C3 mini + TP4056 + LiPo + MOSFET + MPU-6050
- [ ] Route PCB (KiCad — free, industry standard)
- [ ] Order 5 boards from JLCPCB (~₹3,500 for 5)
- [ ] Solder and test
- [ ] Target board size: 35mm × 25mm × 6mm

### Milestone 3 — Wearable Enclosure (Week 8–12)
- [ ] Design wrist shell in Fusion360 / FreeCAD
- [ ] 3D print in PLA (prototype) → ABS (production-like)
- [ ] Silicone strap sourcing (Alibaba / local strap manufacturer)
- [ ] USB-C port cutout for TP4056 charging
- [ ] Target: Wearable on wrist for 24+ hours

### Milestone 4 — Mass Production Ready (Month 4–6)
- [ ] PCB v2 with all components (send to LCSC / JLCPCB assembly)
- [ ] Injection mold quote for enclosure (₹15–25L tooling)
- [ ] CE / FCC / BIS certification research
- [ ] Battery safety (UN38.3 for LiPo shipping)

---

## Firmware Milestones

### Next Sprint (This Week)
- [ ] Real battery ADC read — replace hardcoded `return 100` in `readBatteryPercent()`
- [ ] MPU-6050 I2C integration (`Wire.begin()`, read accel registers)
- [ ] Movement scoring: 5-minute rolling window, light sleep detection

### Sprint 2 (Week 2–3)
- [ ] Smart wake window logic: score movement, trigger alarm at peak within window
- [ ] BLE payload: send `sleep_session` data on wake-up
- [ ] Deep sleep mode between alarm checks (target: 7-day battery)

### Sprint 3 (Week 4–6)
- [ ] OTA firmware update over BLE
- [ ] Multi-alarm priority queue (currently fires first triggered slot)
- [ ] `firmware_version` exposed in telemetry and consumed in app

---

## App Milestones

### Next Sprint (This Week)
- [ ] Fix BLE payload chunking — split payloads > 200 bytes before writing
- [ ] Consume `firmware_version` and `current_time` from telemetry in store
- [ ] iOS `Info.plist`: add `bluetooth-central` background mode

### Sprint 2 (Week 2–3)
- [ ] Sleep history screen — list of past sessions with charts
- [ ] Weekly sleep report (shareable image card)
- [ ] App icon, splash screen, proper bundle ID before store submission

### Sprint 3 (Week 4–6)
- [ ] App Store (iOS) submission
- [ ] Google Play submission
- [ ] In-app subscription (RevenueCat — simplest cross-platform billing)

---

## Feature Priority Matrix

| Feature | Impact | Effort | Priority |
|---|---|---|---|
| Real battery ADC | High | Low (2h firmware) | P0 |
| MPU-6050 sleep detection | Very High | High (2 weeks) | P0 |
| BLE payload chunking fix | Medium | Low (1h app) | P0 |
| iOS background BLE | High | Very Low (10 min) | P0 |
| OTA firmware update | High | High | P1 |
| Sleep history chart | Medium | Medium | P1 |
| App Store submission | Very High | Medium | P1 |
| Weekly report card | Medium | Medium | P2 |
| Partner Mode | High | High | P2 |
| Nap Mode | Medium | Low | P2 |
