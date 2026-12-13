# Immediate Action Plan

## This Week — Do These 5 Things in Order

### 1. Register Startup India (Day 1 — 30 minutes)
- Go to: startupindia.gov.in
- Apply for DPIIT recognition
- Completely free. Unlocks tax benefits, fast-track patent filing, government tenders
- You need: PAN, incorporation certificate (or apply as sole proprietorship first)

### 2. Film the Demo Video (Day 1–2 — 2 hours)
- Use your breadboard. It doesn't need to look finished.
- Script:
  - Shot 1: Phone alarm screen at 6:00 AM. Loud buzz sound.
  - Shot 2: Partner waking up annoyed.
  - Shot 3: LapidVibe band on wrist. Silent vibration. Only wearer wakes.
  - Shot 4: App screen — set alarm, pick pattern, adjust intensity.
  - Shot 5: Text card — "LapidVibe. Coming soon. Join the waitlist."
- Film in one room with decent light. Use your phone.

### 3. Set Up Waitlist Landing Page (Day 2 — 1 hour)
- Use Carrd.co (free tier is enough)
- Headline: "Wake up. Without waking them up."
- Sub-headline: "India's first silent haptic alarm band. ₹2,999. Launching soon."
- One field: email or WhatsApp number
- Embed your demo video

### 4. Add MPU-6050 to Breadboard (Day 3–5 — 4 hours)
- Order from: Robu.in, Fabtolab, or Amazon India (~₹60)
- Wire: SDA → GPIO8, SCL → GPIO9 on ESP32-C3
- Library: `I2Cdev` + `MPU6050` (Arduino library manager)
- Goal: Read raw accelerometer values via Serial Monitor
- This is the feature that separates you from every competitor

### 5. Fix Battery Read in Firmware (Day 3 — 2 hours)
- Add a 100K + 100K voltage divider from LiPo+ to GPIO0 (ADC1_CH0)
- Replace `readBatteryPercent()` stub with real ADC read
- Map: 4.2V → 100%, 3.3V → 0%
- App already renders battery level — zero app changes needed

---

## Week 2–3

- [ ] Place PCB order on JLCPCB (after schematic is done in KiCad)
- [ ] Post demo video on Instagram, YouTube Shorts
- [ ] Seed landing page link in 5 relevant Reddit / Facebook communities
- [ ] Start sleep movement algorithm (accumulate accel data, score variance)
- [ ] Fix BLE payload chunking in app (`bleService.ts`)

## Week 4

- [ ] First PCBs arrive — solder and test
- [ ] Run 10 nights of personal sleep tracking with MPU-6050
- [ ] Launch waitlist publicly
- [ ] If 200+ signups: plan Indiegogo campaign
- [ ] Finalize enclosure design (Fusion360)

---

## Resources and Tools

### Hardware
| Need | Source | Approx Cost |
|---|---|---|
| PCB fabrication (5 boards) | jlcpcb.com | ₹2,500 |
| ESP32-C3 mini | robu.in / amazon | ₹180 |
| MPU-6050 | robu.in | ₹60 |
| TP4056 module | amazon.in | ₹30 |
| LiPo 150mAh | amazon.in | ₹180 |
| Silicone strap | alibaba.com (MOQ 50) | ₹80/unit |
| 3D print service | hub.3dmart.in / local | ₹300/unit |

### Software (All Free)
| Need | Tool |
|---|---|
| PCB design | KiCad (free, open source) |
| 3D enclosure | Fusion360 (free for startups) or FreeCAD |
| Landing page | Carrd.co |
| App subscriptions | RevenueCat (free up to $2,500 MRR) |
| Analytics | PostHog (free self-hosted) |
| Email marketing | Brevo / Mailchimp (free tier) |

### Government Schemes to Apply For
| Scheme | Benefit | Apply At |
|---|---|---|
| Startup India DPIIT | Tax benefits, recognition | startupindia.gov.in |
| MSME Udyam | Subsidized loans, priority | udyamregistration.gov.in |
| Nidhi Prayas | Up to ₹10L prototype grant | nidhi.dsir.gov.in |
| DST-NSTEDB | Tech startup funding | dst.gov.in |

---

## 90-Day North Star Metric

> **500 waitlist signups + 1 working PCB prototype on wrist**

If you hit both by Day 90, you launch the crowdfund.
If you have the PCB but not the signups, do more content before spending on manufacturing.
If you have the signups but not the PCB, stay on breadboard for the crowdfund video — it works fine.
