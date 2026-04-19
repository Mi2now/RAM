export type PackageTier = "value" | "family" | "premium" | "group" | "sadaqah" | "aqiqah";

export interface HadayaPackage {
  id: string;
  tier: PackageTier;
  name: string;
  livestock: "Balami Ram" | "Uda Ram" | "Yankasa Ram" | "Sokoto Red Goat" | "Kuri Cow Share";
  weightKg: [number, number];
  priceNGN: number;
  servings: number;
  highlight?: string;
  inclusions: string[];
  distribution: { household: number; family: number; sadaqah: number };
  badge?: string;
}

export type OrderStage =
  | "booked"
  | "vet_check"
  | "holding_pen"
  | "slaughter"
  | "butchery"
  | "packaging"
  | "cold_storage"
  | "dispatched"
  | "delivered"
  | "sadaqah_distributed"
  | "certificate_issued";

export interface OrderEvent {
  stage: OrderStage;
  at: string;
  by: string;
  note?: string;
  photoUrl?: string;
  lat?: number;
  lng?: number;
}

export interface Order {
  id: string;
  reference: string;
  createdAt: string;
  customer: { name: string; phone: string; email?: string };
  packageId: string;
  animalTagId: string;
  vetCertNo: string;
  abattoirId: string;
  butcherId: string;
  delivery: {
    mode: "home" | "pickup" | "sadaqah_only" | "split";
    address?: string;
    lga?: string;
    state?: string;
    window?: string;
  };
  beneficiaries?: {
    household: string;
    familyFriends: string[];
    sadaqahOrg: string;
  };
  paymentRef: string;
  totalNGN: number;
  currentStage: OrderStage;
  timeline: OrderEvent[];
  livestreamUrl?: string;
  certificateUrl?: string;
}

export interface Animal {
  tagId: string;
  breed: string;
  ageMonths: number;
  weightKg: number;
  vendor: string;
  state: string;
  vetStatus: "pending" | "passed" | "quarantined" | "rejected";
  pen: string;
  arrivedAt: string;
}
