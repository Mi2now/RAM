import Link from "next/link";
import { listOrders, STAGE_LABELS } from "@/lib/data";
import { PACKAGES, formatNaira } from "@/lib/packages";

export const metadata = { title: "My Hadaya — Dashboard" };

export default function Dashboard() {
  const orders = listOrders();
  const totalGiven = orders.reduce((s, o) => s + o.totalNGN, 0);
  const sadaqahCount = orders.filter(o => o.delivery.mode === "sadaqah_only" || o.delivery.mode === "split").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <div className="label-xs mb-1">My Hadaya</div>
          <h1 className="font-display text-4xl text-naija-dark">Assalamu alaikum 👋</h1>
          <p className="text-naija-dark/70 mt-1">Your Qurbani history, certificates and live orders — all in one place.</p>
        </div>
        <Link href="/packages" className="btn-primary">+ New Qurbani</Link>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-10">
        <KPI label="Total orders" value={orders.length.toString()} />
        <KPI label="Lifetime giving" value={formatNaira(totalGiven)} />
        <KPI label="Sadaqah distributions" value={sadaqahCount.toString()} />
        <KPI label="Certificates" value={orders.length.toString()} />
      </div>

      <div className="card overflow-x-auto">
        <table className="table w-full min-w-[760px]">
          <thead>
            <tr>
              <th>Reference</th><th>Package</th><th>Tag</th><th>Status</th><th>Total</th><th>Delivery</th><th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              const p = PACKAGES.find(x => x.id === o.packageId);
              return (
                <tr key={o.id} className="hover:bg-naija-cream/50">
                  <td className="font-mono">{o.reference}</td>
                  <td>{p?.name}</td>
                  <td className="font-mono">{o.animalTagId}</td>
                  <td><span className="chip">{STAGE_LABELS[o.currentStage]}</span></td>
                  <td>{formatNaira(o.totalNGN)}</td>
                  <td className="capitalize">{o.delivery.mode.replace("_", " ")}</td>
                  <td><Link className="text-naija-green font-semibold" href={`/track/${o.reference}`}>Track →</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="card p-6">
          <div className="label-xs mb-2">Certificates & receipts</div>
          <p className="text-sm text-naija-dark/75">Every Qurbani generates a signed PDF certificate (Arabic + English) with the ram's tag, vet cert, butcher ID, weight before/after, and Sadaqah beneficiaries. Zakat/Sadaqah receipts included for tax records.</p>
          <button className="btn-ghost mt-4">Download all ({orders.length})</button>
        </div>
        <div className="card p-6 bg-naija-dark text-white">
          <div className="label-xs text-white/70 mb-2">Tell your story</div>
          <p className="text-white/85 text-sm">Share your Hadaya moment on Instagram or TikTok with <span className="font-semibold">#HadayaNG</span> and tag <span className="font-semibold">@hadaya.ng</span> — we feature one Ummah every Jumu'ah.</p>
          <button className="btn-gold mt-4">Generate Story card</button>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <div className="kpi-num">{value}</div>
      <div className="label-xs">{label}</div>
    </div>
  );
}
