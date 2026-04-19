import Link from "next/link";
import { SEED_ANIMALS } from "@/lib/data";

export const metadata = { title: "Farmer & Vendor Portal — Hadaya NG" };

export default function FarmersPage() {
  const total = SEED_ANIMALS.length;
  const passed = SEED_ANIMALS.filter(a => a.vetStatus === "passed").length;
  const quarantined = SEED_ANIMALS.filter(a => a.vetStatus === "quarantined").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <div className="label-xs mb-2">Farmers &amp; Livestock Vendors</div>
          <h1 className="font-display text-4xl text-naija-dark">Sell to Hadaya. Fair price, guaranteed offtake.</h1>
          <p className="text-naija-dark/75 mt-3 leading-relaxed">
            We buy Balami, Uda, Yankasa, Sokoto Red, and Kuri from registered coops
            and individual herders across Kebbi, Sokoto, Kaduna, Katsina, Kano, Zamfara,
            Borno and Niger. Every animal gets a digital passport from farm-gate to delivery.
          </p>

          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="stat"><div className="kpi-num">{total}</div><div className="label-xs">Animals today</div></div>
            <div className="stat"><div className="kpi-num">{passed}</div><div className="label-xs">Vet-passed</div></div>
            <div className="stat"><div className="kpi-num">{quarantined}</div><div className="label-xs">In quarantine</div></div>
          </div>

          <div className="mt-8 space-y-3 text-sm text-naija-dark/85">
            <Bullet>72-hour payment to bank or Opay wallet — no middlemen cut.</Bullet>
            <Bullet>Hadaya pays FRSC-partnered trucking from farm to Dei-Dei.</Bullet>
            <Bullet>Free vet screening. Rejected animals returned with report &amp; no fee.</Bullet>
            <Bullet>Performance tier (Bronze → Gold → Haji) unlocks forward contracts.</Bullet>
            <Bullet>Weekly SMS with price signals &amp; demand forecast.</Bullet>
          </div>

          <Link href="/farmers/register" className="btn-primary mt-6 inline-flex">Register your farm →</Link>
        </div>

        <div className="card p-6">
          <div className="label-xs mb-1">Current intake — Dei-Dei</div>
          <div className="font-display text-2xl text-naija-dark mb-4">Today's animals</div>
          <div className="space-y-3 max-h-[520px] overflow-auto pr-1">
            {SEED_ANIMALS.map(a => (
              <div key={a.tagId} className="p-3 rounded-xl border border-naija-dark/10">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-sm text-naija-dark">{a.tagId}</div>
                  <span className={`chip ${a.vetStatus === "quarantined" ? "!bg-red-100 !text-red-700" : a.vetStatus === "pending" ? "!bg-amber-100 !text-amber-800" : ""}`}>{a.vetStatus}</span>
                </div>
                <div className="text-xs text-naija-dark/70 mt-1">
                  {a.breed} · {a.weightKg}kg · {a.ageMonths}mo · from {a.vendor} ({a.state})
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6">
        <Tier title="Bronze" perks={["Free vet screen","72h payment","Cash/transfer"]} price="Starter" />
        <Tier title="Gold" perks={["Forward contracts (45 days)","Fuel subsidy to Dei-Dei","Dedicated WhatsApp rep"]} price="After 50 sold" highlight />
        <Tier title="Haji" perks={["Annual volume bonus","Branded farm signage","Feature on Hadaya Farmer of the Month"]} price="After 200 sold" />
      </div>
    </div>
  );
}
function Bullet({ children }: { children: React.ReactNode }) { return <div className="flex gap-2"><span className="text-naija-green">✓</span><span>{children}</span></div>; }
function Tier({ title, perks, price, highlight }: { title: string; perks: string[]; price: string; highlight?: boolean }) {
  return (
    <div className={`card p-6 ${highlight ? "ring-2 ring-naija-green" : ""}`}>
      <div className="flex items-center justify-between">
        <div className="font-display text-2xl text-naija-dark">{title}</div>
        <span className="chip">{price}</span>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-naija-dark/80">
        {perks.map(p => <li key={p}>• {p}</li>)}
      </ul>
    </div>
  );
}
