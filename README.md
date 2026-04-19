# 🐏 Hadaya NG — Nigeria's End-to-End Qurbani / Sallah Platform

> **Pen to plate to the poor.** Modeled on the Saudi Arabian **Adahi** project (the world's largest halal-sacrifice platform), rebuilt for Nigeria and anchored in Abuja's Dei-Dei livestock market, Gwagwalada Modern Abattoir, and Idu Industrial cold hub.

Eid-el-Kabir 1447 AH (2026) is approaching. Ram prices have doubled year-on-year, the Niger Republic livestock ban persists, and millions of Nigerian Muslim households — plus a large diaspora — need a trustworthy, transparent, and dignified way to fulfil the Sunnah of Qurbani. Hadaya NG is that platform.

---

## ✨ What's in the box

| Surface | Route | Purpose |
|---|---|---|
| **Landing** | `/` | Brand story, featured packages, trust bar, social proof |
| **Packages** | `/packages` | Full catalogue (value, family, premium, group-cow, sadaqah-only, aqiqah) |
| **Order flow** | `/order?pkg=…` | 4-step checkout — package → contact → delivery/distribution → pay |
| **Live tracking** | `/track`, `/track/[ref]` | QR + 11-stage timeline: booked → vet check → slaughter → butchery → packaging → cold storage → dispatch → delivery → sadaqah → certificate |
| **My Hadaya** | `/dashboard` | Customer order history, lifetime giving, certificates |
| **Operations** | `/operations` | Live KPI command-room — pipeline bars, slaughter queue, cold-chain telemetry, logistics |
| **Farmer portal** | `/farmers` | Vendor onboarding, inventory, tiered offtake program |
| **Policy** | `/about`, `/zakat-policy`, `/privacy`, `/terms` | Shariah, NAFDAC, NDPA, refund policies |
| **APIs** | `/api/orders`, `/api/orders/[id]` | POST to place order, GET/PATCH to fetch/advance stage |

### Platform pillars (inspired by Adahi)

1. **IoT-tagged livestock** — every ram/cow gets a digital passport from farm-gate, with QR-resolvable vet cert, breed, age, weight, pen, and vendor.
2. **Halal-witnessed slaughter** — certified butchers, Qiblah-facing, short 30-sec clip (Premium = private livestream).
3. **Automated butchery & cold chain** — HACCP-aligned cuts, vacuum-sealed, batch-coded, 2–7 °C chillers, -19 °C blast.
4. **Sunnah 1/3-1/3-1/3 auto-distribution** — household / family / Sadaqah, with photo + beneficiary list as proof.
5. **Diaspora-ready payments** — Paystack, Flutterwave, Stripe (USD/GBP), Jaiz Bank transfer.
6. **Live tracking dashboard** — timeline, GPS on rider, certificate generation, WhatsApp + SMS notifications.

---

## 🏗️ Tech stack

- **Next.js 14** (App Router, React 18, TypeScript strict)
- **Tailwind CSS 3** with custom Naija palette (green `#008751`, gold `#c69749`, cream `#f7f3ea`)
- **QRCode** server-render for per-order QR labels
- **In-memory data layer** in `lib/data.ts` — swap for Supabase / Postgres / Firestore in production
- **Route handlers** (`app/api/*`) for orders; easy to lift to a Nest or Fastify microservice

```
hadaya-ng/
├─ app/
│  ├─ page.tsx                 # landing
│  ├─ packages/page.tsx
│  ├─ order/page.tsx           # 4-step checkout
│  ├─ track/page.tsx, [id]/page.tsx
│  ├─ dashboard/page.tsx       # My Hadaya
│  ├─ operations/page.tsx      # Ops command room
│  ├─ farmers/page.tsx         # Vendor portal
│  ├─ about, privacy, terms, zakat-policy
│  └─ api/orders/(route|[id]/route).ts
├─ components/ (SiteHeader, SiteFooter)
├─ lib/ (types, packages, data)
├─ tailwind.config.ts
└─ README.md
```

---

## 🚀 Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

**Demo order references** already seeded: `HDY-24001` (in butchery), `HDY-24002` (dispatched), `HDY-24003` (sadaqah distributed).

Build for production: `npm run build && npm start`.

---

## 🧭 Roadmap to Eid

- **Week 1–2 (now):** Integrate Paystack/Flutterwave + Jaiz Bank, real DB (Supabase), SMS via Termii.
- **Week 3:** Onboard 20 farmers in Kebbi/Sokoto/Katsina; sign Gwagwalada Abattoir MoU.
- **Week 4:** JAKIM-aligned halal SOPs signed off by Shariah Board; NAFDAC facility inspection.
- **Week 5:** Soft-launch with 500 rams to FCT; open diaspora orders in UK/US/Canada.
- **Week 6 (Eid week):** Scale to 5,000 rams, 2 cow herds, daily livestream, 24/7 war-room.

---

## 📱 Social / growth playbook

- **TikTok unboxings** — diaspora daughter sends ram to dad in Kano, films his reaction.
- **Instagram Reels** — 30-sec "ram to plate" time-lapse per customer, shareable QR story card.
- **WhatsApp bulk orders** — mosque / company WhatsApp groups order 10+ rams at a discount.
- **#HadayaNG** — feature one Ummah story every Jumu'ah.
- **Partner influencers** — Islamic lifestyle creators in Abuja, Kano, Lagos, London.

---

## 📜 Compliance

- Nigeria Data Protection Act (NDPA) 2023
- NAFDAC / FMARD meat-handling guidelines
- JAKIM-aligned Halal SOPs (Nigerian halal certifiers: Jaiz Halal, Halal Research Council Nigeria)
- HACCP / ISO 22000 food-safety roadmap
- Shariah Board (Maliki, Shafi'i, Hanbali)

Built with love and sincere intent, in Abuja. 🇳🇬
