# XYZ Trip Control — Vendor Shortlist & Build vs Buy

**One-pager for ownership decision**  
Product: chain-of-custody control for oil + building materials (mixed fleet, weak destination scales)

---

## Build vs buy

| Layer | Build or buy? | Why |
|-------|----------------|-----|
| **Trip Control app + rules engine** | **Build** | Your fraud logic, stock reconciliation, port workflows, and evidence vault are the IP |
| **GPS / telematics hardware + feed** | **Buy** | Commodity; vendors already solve devices, SIM, uptime |
| **Maps / geofencing / routing** | **Buy** | Google / Mapbox / HERE |
| **SMS / WhatsApp OTP** | **Buy** | Termii, Africa’s Talking, Twilio |
| **Weighbridge capture** | **Buy hardware + light integrate** | Prefer auto ticket from scale; avoid typed weights |
| **E-seals (oil first)** | **Buy** | Hardware + vendor API; wire into your trips |
| **Full TMS / ERP** | **Don’t buy first** | Too broad; weak fit for port petty theft + production under-count |
| **AI camera analytics** | **Buy later** | Phase 2 after basics work |

**Rule of thumb:** Rent pipes (GPS, maps, SMS, scales). Own the brain (trips, alerts, reconciliation, audit log).

---

## Vendor shortlist (MVP-ready)

### A. Fleet GPS (pick one primary + allow contractor BYO)

| Vendor | Fit for XYZ | Notes |
|--------|-------------|--------|
| **Local GPS aggregator / Traccar-compatible** | Best start for mixed fleets | Lower cost; many African/ME trackers speak standard protocols |
| **Samsara** | Strong if fleet mostly owned | Excellent API; higher cost |
| **Geotab** | Enterprise fleets | Mature feed API |
| **Motive** | Owned US/CA-style fleets | Less ideal if contractors dominate |

**Recommendation:** Local/compatible trackers for contractors + owned trucks; abstract behind one `TelemetryProvider` in your API.

### B. Maps

| Vendor | Use |
|--------|-----|
| **Google Maps Platform** or **Mapbox** | Geofences, ETA, reverse geocode, live map in dashboard |

### C. Messaging (POD OTP)

| Vendor | Use |
|--------|-----|
| **Termii** / **Africa’s Talking** | Regional SMS/WhatsApp |
| **Twilio** | Global fallback |

### D. Weighbridge

| Option | Use |
|--------|-----|
| **Scale + indicator with serial/IP → your gateway** | Most common on industrial sites |
| **eWeighbridge / similar ticket software** | If buying a software layer on the bridge |
| **Portable axle scales** | Spot audits when customers have no bridge |

### E. Cargo seals

| Phase | Choice |
|-------|--------|
| **MVP** | Numbered high-security bolt/cable seals + photo + seal log in app |
| **Oil upgrade** | GPS e-seal / ECTS vendor with REST/webhooks (tamper + location) |

### F. Vision (optional MVP+)

| Vendor | Use |
|--------|-----|
| **Google Cloud Vision** / **AWS Rekognition** | Plate + seal number OCR from load photos |

---

## 90-day commercial path

| Phase | Spend focus | Outcome |
|-------|-------------|---------|
| **Days 1–30** | App MVP + maps + SMS + phone GPS/demo trackers | Working trip + POD + alerts |
| **Days 31–60** | Hardwired GPS on priority trucks + weighbridge ingest | Machine weights + live trail |
| **Days 61–90** | E-seals on oil + daily stock reconcile + contractor compliance gate | Same-day fraud flags |

---

## Decision for the owner

1. **Approve build** of XYZ Trip Control (mobile + dashboard + API).  
2. **Select GPS vendor** after a 2-week pilot on 5 trucks.  
3. **Budget seals + cameras + scale integration** as operations spend, not “software only.”  
4. **Do not wait** for customer weighbridges — origin weight + seal + GPS + OTP is the v1 truth model.
