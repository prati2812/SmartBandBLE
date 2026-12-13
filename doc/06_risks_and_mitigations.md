# Risks and Mitigations

## Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Breadboard → PCB transition delays | High | Medium | Use JLCPCB assembly service. Order 10 PCBs not 5. Expect 2 PCB spins. |
| MPU-6050 sleep detection inaccurate | Medium | High | Algorithm validated against 50+ nights of data before launch claim |
| LiPo 150mAh battery life < 3 days | Medium | High | Use NimBLE deep sleep mode. ADC battery read helps users manage. |
| BLE disconnect during alarm | Low | High | Alarms stored on-device NVS flash — fire independently of phone connection |
| iOS App Store rejection (health claims) | Medium | High | Never claim to "diagnose", "treat", or "monitor health". Frame as "sleep convenience tool". |
| BLE payload > MTU truncated | Medium | Medium | Fix payload chunking in app before first user test |

## Business Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Low crowdfund conversion | Medium | High | Validate with waitlist first. If < 200 signups, don't launch crowdfund. |
| Chinese competitor copies at ₹999 | High (Year 2+) | Medium | Moat is app quality, community, and India-first support. Not hardware IP. |
| Manufacturing quality issues at scale | Medium | High | Do 100-unit pilot batch before 1,000-unit run. Test every unit. |
| Founding team bandwidth (1–2 people) | High | Medium | Focus on one thing at a time. Ship PCB before thinking about scale. |
| BIS certification required for India sale | Medium | High | Research BIS IS 13252 (IT equipment) requirement early. Can sell D2C without for initial batch. |

## Regulatory Notes (India)

- **BIS certification** — Required for electronic devices sold in India at scale. Not required for prototype / small batch / D2C. Apply via BIS portal when you hit 500+ units/month.
- **FDA (US)** — Not applicable if you don't export to US. If you do: frame as "wellness device", not medical device. Never claim sleep disorder treatment.
- **Privacy** — Sleep data is sensitive. Add a clear Privacy Policy before app store submission. Data stored locally by default is the safest architecture (which you already have).
- **CE marking** — Required for EU export. Skip until Year 2.

## Worst Case Scenario Planning

**If the crowdfund fails:**
- Sell 50 units directly to friends, family, local communities at cost price
- Gather 30 testimonials and video reviews
- Relaunch with social proof

**If the PCB has bugs:**
- Always keep breadboard version working as fallback demo unit
- Never promise a ship date until PCB v2 is in hand and tested

**If a competitor launches at ₹1,499:**
- Your moat: app quality, smart wake window (they won't have MPU-6050 algorithms), community
- Lower your hardware price, increase app subscription value
