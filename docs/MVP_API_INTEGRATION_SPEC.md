# XYZ Trip Control — MVP API Integration Spec

**Audience:** Engineering / implementation partner  
**Scope:** Minimum viable product for fraud-visible distribution (oil + building materials)

---

## 1. System context

```
[Weighbridge] [GPS devices] [SMS gateway] [Maps]
       \           |            |          /
        \          |            |         /
              XYZ Trip Control API
                     |
        +------------+------------+
        |            |            |
   Mobile App   Owner Dashboard  Alerts
```

**Source of truth:** append-only trip **events**. Weights, seals, GPS points, and POD are events — not editable spreadsheet cells.

---

## 2. Core resources

| Resource | Purpose |
|----------|---------|
| `Vehicle` | Plate, type (tanker/flatbed), owned vs contractor, trackerId |
| `Driver` | ID, phone, risk score |
| `Product` | Oil / aggregate / bagged; variance tolerance |
| `Location` | Plant, port gate, customer; lat/lng + geofence radius |
| `Trip` | One load from dispatch to close |
| `TripEvent` | Immutable checkpoint (weigh, seal, gps, gate, pod, exception) |
| `Alert` | Open case when rules fire |
| `StockSnapshot` | Daily opening/produced/loaded/closing (esp. oil) |

---

## 3. MVP endpoints

Base: `https://api.xyz-trip.example/v1`  
Auth: Bearer JWT (roles: `loader`, `gate`, `driver`, `receiver`, `ops`, `owner`)

### Trips

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/trips` | Create trip (vehicle, driver, product, destination) |
| `GET` | `/trips` | List/filter (`status`, `driverId`, `from`, `to`) |
| `GET` | `/trips/{id}` | Trip + latest summary |
| `GET` | `/trips/{id}/events` | Full event timeline |
| `POST` | `/trips/{id}/events` | Append event (see types below) |
| `POST` | `/trips/{id}/close` | Close after POD + optional variance review |

### Telemetry & alerts

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/telemetry/ingest` | GPS batch from device vendor webhook/adapter |
| `GET` | `/trips/{id}/trail` | Ordered GPS points |
| `GET` | `/alerts` | Open/resolved alerts |
| `POST` | `/alerts/{id}/ack` | Acknowledge / assign |
| `POST` | `/alerts/{id}/resolve` | Resolve with notes |

### Stock (oil + bulk)

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/stock/snapshots` | Record shift dips / production |
| `GET` | `/stock/reconcile` | `opening + produced - loaded vs closing` |
| `GET` | `/stock/variances` | Over-tolerance days/products |

### Reference

| Method | Path | Description |
|--------|------|-------------|
| `GET/POST` | `/vehicles`, `/drivers`, `/products`, `/locations` | Master data |
| `POST` | `/pod/otp/send` | Send OTP to receiver phone |
| `POST` | `/pod/otp/verify` | Verify OTP → emit `pod.confirmed` event |

---

## 4. Trip event types

```json
{
  "type": "weigh.dispatch | seal.applied | gate.exit | gps.ping | seal.broken | pod.confirmed | exception.note",
  "at": "2026-03-08T10:42:00Z",
  "actorId": "user_123",
  "payload": {},
  "evidenceUrls": ["https://.../photo.jpg"]
}
```

| Type | Required payload |
|------|------------------|
| `weigh.dispatch` | `grossKg`, `tareKg`, `netKg`, `ticketNo`, `source` (`bridge` \| `manual`) |
| `seal.applied` | `sealNo`, optional `photoUrl` |
| `gate.exit` | `checkpointId`, `officerId` |
| `gps.ping` | `lat`, `lng`, `speedKph`, `heading` |
| `seal.broken` | `sealNo`, `lat`, `lng`, `reason?` |
| `pod.confirmed` | `receiverName`, `otpVerified`, `lat`, `lng`, `photoUrls[]` |
| `exception.note` | `code`, `message` |

Manual weigh events always create a **low-trust** flag for ops review.

---

## 5. Rule engine (MVP algorithms)

Run after each relevant event:

| Rule ID | Condition | Alert |
|---------|-----------|-------|
| `WGT_VARIANCE` | Declared receive vs dispatch net > product tolerance | High |
| `SEAL_MISMATCH` | POD/checkpoint seal ≠ applied seal | Critical |
| `SEAL_BREAK` | `seal.broken` outside authorized geofence | Critical |
| `GPS_DARK` | No ping > N minutes while `in_transit` | High |
| `ROUTE_DEV` | Outside corridor geofence > threshold | Medium |
| `STOP_LONG` | Unauthorized stop > M minutes | Medium |
| `POD_GEO` | POD lat/lng outside customer geofence | High |
| `STOCK_GAP` | Daily oil book ≠ physical | Critical |
| `NO_TRACKER` | Trip started without live tracker | Block load (policy) |

**Settlement policy (config):** unpaid / unclosed trips while Critical alerts open.

---

## 6. External integrations (adapters)

| Integration | Direction | Contract |
|-------------|-----------|----------|
| GPS vendor | Inbound webhook → `/telemetry/ingest` | Normalize to `gps.ping` |
| Maps | Outbound | Geocode, distance, geofence check |
| SMS/WhatsApp | Outbound | OTP send |
| Weighbridge | Inbound webhook or poll | Auto `weigh.dispatch` |
| Object storage | Outbound | Evidence upload (signed URLs) |
| E-seal (phase 1.5) | Inbound | Map tamper → `seal.broken` |

Each vendor behind an **adapter interface** so XYZ can switch GPS without rewriting the app.

---

## 7. Security & audit

- Role-based access; drivers only see assigned trips  
- Evidence stored immutable; trip events never UPDATE (corrections = new compensating event)  
- All admin overrides logged with actor + reason  
- PII minimized on receiver OTP flows  

---

## 8. MVP success metrics

- 100% outbound loads have weigh + seal + trip ID  
- GPS coverage ≥ 95% of in-transit minutes on enrolled trucks  
- Alerts created < 2 minutes after rule breach  
- Daily oil reconcile completed before next shift sign-off  
- Owner can open any trip and see **timeline + map + evidence** in one screen  

---

## 9. Out of scope for MVP

- Full accounting/ERP  
- Customer-side weighbridge mandate  
- ML fraud models (rules first)  
- Fence-line video AI (phase 2)
