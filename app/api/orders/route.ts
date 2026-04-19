import { NextResponse } from "next/server";
import { addOrder, listOrders } from "@/lib/data";
import { PACKAGES } from "@/lib/packages";
import type { Order } from "@/lib/types";

function genRef() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `HDY-26${n}`;
}
function genTag(breed: string) {
  const prefix = breed.startsWith("Balami") ? "NG-BLM" : breed.startsWith("Uda") ? "NG-UDA" : breed.includes("Goat") ? "NG-SRG" : breed.includes("Cow") ? "NG-KUR" : "NG-YNK";
  return `${prefix}-${Math.floor(10000 + Math.random() * 90000)}`;
}

export async function GET() {
  return NextResponse.json({ orders: listOrders() });
}

export async function POST(req: Request) {
  const body = await req.json();
  const pkg = PACKAGES.find(p => p.id === body.packageId) ?? PACKAGES[0];
  const reference = genRef();
  const order: Order = {
    id: reference,
    reference,
    createdAt: new Date().toISOString(),
    customer: { name: body.name || "Customer", phone: body.phone || "", email: body.email },
    packageId: pkg.id,
    animalTagId: genTag(pkg.livestock),
    vetCertNo: `FCT-VET-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    abattoirId: "GWG-ABT-02",
    butcherId: "BTC-019",
    delivery: {
      mode: body.deliveryMode || "home",
      address: body.address,
      lga: body.lga,
      state: body.state,
      window: body.window,
    },
    beneficiaries: {
      household: body.household || "",
      familyFriends: (body.familyFriends || "").split(",").map((s: string) => s.trim()).filter(Boolean),
      sadaqahOrg: body.sadaqahOrg || "Hadaya discretionary",
    },
    paymentRef: `${(body.paymentMethod || "PSK").toString().slice(0, 3).toUpperCase()}_${Math.random().toString(16).slice(2, 10)}`,
    totalNGN: pkg.priceNGN,
    currentStage: "booked",
    timeline: [{ stage: "booked", at: new Date().toISOString(), by: "Hadaya Platform", note: "Payment received, ram reservation queued." }],
  };
  addOrder(order);
  return NextResponse.json({ ok: true, reference: order.reference });
}
