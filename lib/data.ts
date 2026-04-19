import type { Animal, Order, OrderStage } from "./types";

const STAGES: OrderStage[] = [
  "booked",
  "vet_check",
  "holding_pen",
  "slaughter",
  "butchery",
  "packaging",
  "cold_storage",
  "dispatched",
  "delivered",
  "sadaqah_distributed",
  "certificate_issued",
];

export const STAGE_LABELS: Record<OrderStage, string> = {
  booked: "Order booked",
  vet_check: "Veterinary inspection",
  holding_pen: "Rested in holding pen",
  slaughter: "Halal slaughter",
  butchery: "Butchery & dressing",
  packaging: "Hygienic packaging",
  cold_storage: "Cold storage (2–7 °C)",
  dispatched: "Dispatched to address",
  delivered: "Delivered to household",
  sadaqah_distributed: "Sadaqah distributed",
  certificate_issued: "Certificate issued",
};

export const STAGE_ORDER = STAGES;

const ISO = (daysAgo = 0, hour = 9) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, 12, 0, 0);
  return d.toISOString();
};

export const SEED_ANIMALS: Animal[] = [
  { tagId: "NG-BLM-10241", breed: "Balami", ageMonths: 14, weightKg: 62, vendor: "Argungu Ranch Coop", state: "Kebbi", vetStatus: "passed", pen: "A-12", arrivedAt: ISO(3) },
  { tagId: "NG-UDA-10317", breed: "Uda",    ageMonths: 13, weightKg: 44, vendor: "Dei-Dei Traders Assoc.", state: "Katsina", vetStatus: "passed", pen: "B-03", arrivedAt: ISO(2) },
  { tagId: "NG-YNK-10402", breed: "Yankasa",ageMonths: 12, weightKg: 31, vendor: "Kwara Livestock Ltd",    state: "Kwara",   vetStatus: "passed", pen: "B-07", arrivedAt: ISO(2) },
  { tagId: "NG-BLM-10478", breed: "Balami", ageMonths: 15, weightKg: 68, vendor: "Sokoto Herders Coop",    state: "Sokoto",  vetStatus: "pending", pen: "Q-01", arrivedAt: ISO(1) },
  { tagId: "NG-SRG-10519", breed: "Sokoto Red Goat", ageMonths: 9, weightKg: 22, vendor: "Jega Coop",      state: "Kebbi",   vetStatus: "passed", pen: "G-04", arrivedAt: ISO(1) },
  { tagId: "NG-UDA-10608", breed: "Uda",    ageMonths: 14, weightKg: 41, vendor: "Zaria Farms",            state: "Kaduna",  vetStatus: "quarantined", pen: "Q-02", arrivedAt: ISO(0, 6) },
];

function buildTimeline(current: OrderStage, animalTag: string): Order["timeline"] {
  const idx = STAGE_ORDER.indexOf(current);
  return STAGE_ORDER.slice(0, idx + 1).map((stage, i) => ({
    stage,
    at: ISO(Math.max(0, 3 - i), 7 + i),
    by:
      stage === "vet_check" ? "Dr. A. Sulaiman, FCT Vet Service"
      : stage === "slaughter" ? "Ustadh Isa Bello (certified butcher)"
      : stage === "butchery" ? "Hadaya Gwagwalada Butchery"
      : stage === "packaging" ? "Hadaya Cold Hub, Idu"
      : stage === "dispatched" ? "Rider #RD-217 (Hadaya Logistics)"
      : "Hadaya Ops",
    note:
      stage === "vet_check" ? `Animal ${animalTag} — healthy, age & weight verified` :
      stage === "slaughter" ? "Qiblah-facing, sharp knife, Bismillah recited" :
      stage === "packaging" ? "Vacuum-sealed, food-grade, batch-coded" :
      undefined,
    lat: stage === "dispatched" ? 9.0643 : undefined,
    lng: stage === "dispatched" ? 7.4892 : undefined,
  }));
}

export const SEED_ORDERS: Order[] = [
  {
    id: "HDY-24001",
    reference: "HDY-24001",
    createdAt: ISO(4),
    customer: { name: "Alhaji Musa Ibrahim", phone: "+234 803 000 1122", email: "musa@example.ng" },
    packageId: "pkg-family-uda",
    animalTagId: "NG-UDA-10317",
    vetCertNo: "FCT-VET-2026-8811",
    abattoirId: "GWG-ABT-02",
    butcherId: "BTC-019",
    delivery: { mode: "home", address: "14 Mamman Nasir Crescent, Asokoro", lga: "AMAC", state: "FCT", window: "Eid Day, 10:00–14:00" },
    beneficiaries: { household: "Ibrahim family — 6", familyFriends: ["Wife's family (Wuse II)", "Office colleagues"], sadaqahOrg: "Gwagwalada IDP Camp" },
    paymentRef: "PSK_0x91a3bf",
    totalNGN: 420000,
    currentStage: "butchery",
    timeline: buildTimeline("butchery", "NG-UDA-10317"),
    livestreamUrl: "/stream/HDY-24001",
  },
  {
    id: "HDY-24002",
    reference: "HDY-24002",
    createdAt: ISO(5),
    customer: { name: "Dr. Aisha Bello", phone: "+234 809 555 2020" },
    packageId: "pkg-premium-balami",
    animalTagId: "NG-BLM-10241",
    vetCertNo: "FCT-VET-2026-8790",
    abattoirId: "GWG-ABT-01",
    butcherId: "BTC-004",
    delivery: { mode: "split", address: "Plot 7, Katampe Extension", lga: "AMAC", state: "FCT", window: "Eid Day, 08:30–11:30" },
    beneficiaries: { household: "Bello household — 8", familyFriends: ["Parents (Kano)", "Siblings (Maitama)"], sadaqahOrg: "Kuje Almajiri School" },
    paymentRef: "FLW_0x7783aa",
    totalNGN: 780000,
    currentStage: "dispatched",
    timeline: buildTimeline("dispatched", "NG-BLM-10241"),
    livestreamUrl: "/stream/HDY-24002",
  },
  {
    id: "HDY-24003",
    reference: "HDY-24003",
    createdAt: ISO(6),
    customer: { name: "Hadiza Yusuf (Diaspora, London)", phone: "+44 7700 900112", email: "hadiza@example.uk" },
    packageId: "pkg-sadaqah",
    animalTagId: "NG-YNK-10402",
    vetCertNo: "FCT-VET-2026-8762",
    abattoirId: "GWG-ABT-02",
    butcherId: "BTC-022",
    delivery: { mode: "sadaqah_only", window: "Eid Day morning" },
    beneficiaries: { household: "—", familyFriends: [], sadaqahOrg: "NEMA IDP Camp, Kuchingoro" },
    paymentRef: "STR_0xabcdef",
    totalNGN: 320000,
    currentStage: "sadaqah_distributed",
    timeline: buildTimeline("sadaqah_distributed", "NG-YNK-10402"),
  },
];

// In-memory store (replace with DB/Supabase/Firestore for production)
let ORDERS: Order[] = [...SEED_ORDERS];

export function listOrders(): Order[] {
  return ORDERS;
}
export function getOrder(ref: string): Order | undefined {
  return ORDERS.find(o => o.reference.toUpperCase() === ref.toUpperCase());
}
export function addOrder(o: Order) {
  ORDERS = [o, ...ORDERS];
}
export function advanceOrder(ref: string, stage: OrderStage, note?: string) {
  const o = getOrder(ref);
  if (!o) return;
  o.currentStage = stage;
  o.timeline.push({ stage, at: new Date().toISOString(), by: "Hadaya Ops", note });
}
