import { NextResponse } from "next/server";
import { advanceOrder, getOrder } from "@/lib/data";
import type { OrderStage } from "@/lib/types";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const order = getOrder(params.id);
  if (!order) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ order });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { stage, note } = (await req.json()) as { stage: OrderStage; note?: string };
  advanceOrder(params.id, stage, note);
  const order = getOrder(params.id);
  return NextResponse.json({ ok: true, order });
}
