import Link from "next/link";
import { listOrders, SEED_ANIMALS, STAGE_LABELS, STAGE_ORDER } from "@/lib/data";
import { PACKAGES, formatNaira } from "@/lib/packages";

export const metadata = { title: "Operations Dashboard — Hadaya NG" };

export default function OpsDashboard() {
  const orders = listOrders();
  const revenue = orders.reduce((s, o) => s + o.totalNGN, 0);
  const inQueue = orders.filter(o => ["booked", "vet_check", "holding_pen"].includes(o.currentStage)).length;
  const onLine  = orders.filter(o => ["slaughter", "butchery", "packaging", "cold_storage"].includes(o.currentStage)).length;
  const outbound= orders.filter(o => ["dispatched", "delivered", "sadaqah_distributed"].includes(o.currentStage)).length;
  const stageCounts: Record<string, number> = {};
  STAGE_ORDER.forEach(s => stageCounts[s] = orders.filter(o => o.currentStage === s).length);
  const maxStage = Math.max(1, ...Object.values(stageCounts));

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="label-xs mb-1">Operations Command — Abuja FCT</div>
          <h1 className="font-display text-4xl text-naija-dark">Eid-el-Kabir 2026 · Live</h1>
          <p className="text-naija-dark/70 mt-1">Gwagwalada Abattoir · Dei-Dei Holding · Idu Cold Hub · FRSC logistics</p>
        </div>
        <div className="flex gap-2">
          <span className="chip">🟢 All facilities online</span>
          <span className="chip">Cold chain 3.2°C</span>
          <span className="chip">Butchers on duty: 42</span>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <KPI label="Orders placed" value={orders.length.toString()} delta="+18 this hour" />
        <KPI label="Revenue (NGN)" value={formatNaira(revenue)} delta="+₦1.2m today" />
        <KPI label="On the line" value={onLine.toString()} delta={`${inQueue} queued`} />
        <KPI label="Outbound / distributed" value={outbound.toString()} delta="avg 32 min/order" />
      </div>

      {/* Pipeline visualization */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="label-xs">Production pipeline</div>
            <div className="font-display text-xl text-naija-dark">Orders by stage (last 24h)</div>
          </div>
          <Link href="/operations/board" className="text-naija-green font-semibold text-sm">Kanban view →</Link>
        </div>
        <div className="mt-6 grid grid-cols-11 gap-2 items-end h-40">
          {STAGE_ORDER.map(s => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className="w-full bg-naija-green/15 rounded-t" style={{ height: `${(stageCounts[s] / maxStage) * 100}%` }}>
                <div className="w-full bg-naija-green rounded-t" style={{ height: `${(stageCounts[s] / maxStage) * 100}%` }} />
              </div>
              <div className="text-[10px] text-naija-dark/70 text-center leading-tight">{STAGE_LABELS[s]}</div>
              <div className="text-xs font-semibold text-naija-dark">{stageCounts[s]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card overflow-x-auto">
          <div className="p-5 border-b border-naija-dark/10 flex items-center justify-between">
            <div>
              <div className="label-xs">Live orders</div>
              <div className="font-display text-xl text-naija-dark">Slaughter queue &amp; butchery floor</div>
            </div>
            <div className="text-xs text-naija-dark/60">Updated seconds ago</div>
          </div>
          <table className="table w-full min-w-[720px]">
            <thead>
              <tr><th>Ref</th><th>Ram tag</th><th>Package</th><th>Stage</th><th>Customer</th><th>Delivery</th></tr>
            </thead>
            <tbody>
              {orders.map(o => {
                const p = PACKAGES.find(x => x.id === o.packageId);
                return (
                  <tr key={o.id} className="hover:bg-naija-cream/50">
                    <td className="font-mono text-naija-green"><Link href={`/track/${o.reference}`}>{o.reference}</Link></td>
                    <td className="font-mono">{o.animalTagId}</td>
                    <td>{p?.name}</td>
                    <td><span className="chip">{STAGE_LABELS[o.currentStage]}</span></td>
                    <td>{o.customer.name}</td>
                    <td className="capitalize">{o.delivery.mode.replace("_", " ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="card p-5">
          <div className="label-xs">Livestock inventory</div>
          <div className="font-display text-xl text-naija-dark mb-3">Dei-Dei holding pens</div>
          <div className="space-y-3 max-h-[420px] overflow-auto pr-1">
            {SEED_ANIMALS.map(a => (
              <div key={a.tagId} className="p-3 rounded-xl border border-naija-dark/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-naija-gold/20 grid place-items-center text-sm">🐏</div>
                <div className="flex-1">
                  <div className="font-mono text-sm text-naija-dark">{a.tagId}</div>
                  <div className="text-xs text-naija-dark/60">{a.breed} · {a.weightKg}kg · {a.ageMonths}mo · {a.state}</div>
                </div>
                <span className={`chip ${a.vetStatus === "quarantined" ? "!bg-red-100 !text-red-700" : a.vetStatus === "pending" ? "!bg-amber-100 !text-amber-800" : ""}`}>
                  {a.vetStatus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Facility telemetry */}
      <div className="grid md:grid-cols-3 gap-4 mt-8">
        <Telemetry title="Gwagwalada Abattoir" rows={[["Slaughter lines", "6 / 6"], ["Throughput/hr", "84 rams"], ["Avg cycle", "9m 40s"], ["Halal inspector", "Ustadh Idris M."]]} />
        <Telemetry title="Idu Cold Hub" rows={[["Chiller A", "3.2 °C ✓"], ["Chiller B", "4.1 °C ✓"], ["Blast freezer", "-19 °C ✓"], ["Pack rate", "120 packs/hr"]]} />
        <Telemetry title="Logistics" rows={[["Riders active", "28 (FCT) · 14 (Lagos)"], ["FRSC escorts", "4 convoys"], ["Avg home ETA", "42 min"], ["Delivered today", "312"]]} />
      </div>
    </div>
  );
}

function KPI({ label, value, delta }: { label: string; value: string; delta?: string }) {
  return (
    <div className="stat">
      <div className="kpi-num">{value}</div>
      <div className="label-xs">{label}</div>
      {delta && <div className="text-xs text-naija-green font-semibold mt-1">↑ {delta}</div>}
    </div>
  );
}
function Telemetry({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="card p-5">
      <div className="font-display text-lg text-naija-dark">{title}</div>
      <div className="divider my-3" />
      <ul className="text-sm space-y-2">
        {rows.map(([k, v]) => (
          <li key={k} className="flex justify-between"><span className="text-naija-dark/60">{k}</span><span className="font-semibold text-naija-dark">{v}</span></li>
        ))}
      </ul>
    </div>
  );
}
