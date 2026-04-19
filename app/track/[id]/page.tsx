import Link from "next/link";
import QRCode from "qrcode";
import { getOrder, STAGE_LABELS, STAGE_ORDER } from "@/lib/data";
import { PACKAGES, formatNaira } from "@/lib/packages";

type Props = { params: { id: string }; searchParams?: { new?: string } };

export default async function TrackOrderPage({ params, searchParams }: Props) {
  const order = getOrder(params.id);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-naija-dark">Reference not found</h1>
        <p className="text-naija-dark/70 mt-2">We couldn't find <span className="font-mono">{params.id}</span>.</p>
        <Link href="/track" className="btn-primary mt-6 inline-flex">← Back to track</Link>
      </div>
    );
  }

  const pkg = PACKAGES.find(p => p.id === order.packageId);
  const qrDataUrl = await QRCode.toDataURL(`https://hadaya.ng/track/${order.reference}`, { margin: 1, width: 220, color: { dark: "#003d24", light: "#f7f3ea" } });
  const currentIdx = STAGE_ORDER.indexOf(order.currentStage);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {searchParams?.new && (
        <div className="card p-4 mb-6 bg-naija-green text-white">
          ✓ Order confirmed. Save this link or scan the QR below — you can share it with family.
        </div>
      )}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="label-xs mb-1">Live tracking</div>
          <h1 className="font-display text-3xl text-naija-dark">Order {order.reference}</h1>
          <p className="text-naija-dark/70 mt-1">
            {pkg?.name} • Tag <span className="font-mono">{order.animalTagId}</span> • Vet cert <span className="font-mono">{order.vetCertNo}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="chip">Current: {STAGE_LABELS[order.currentStage]}</span>
          <Link href="/dashboard" className="btn-ghost">My Hadaya →</Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-2 card p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="font-display text-xl text-naija-dark">Timeline</div>
            <div className="text-xs text-naija-dark/60">{currentIdx + 1}/{STAGE_ORDER.length} steps</div>
          </div>
          <div className="mt-6 relative pl-5 border-l border-naija-dark/10 space-y-6">
            {STAGE_ORDER.map((stage, i) => {
              const evt = order.timeline.find(e => e.stage === stage);
              const isDone = i <= currentIdx;
              const isActive = i === currentIdx;
              return (
                <div key={stage} className={`relative pl-2 timeline-dot ${isActive ? "active" : !isDone ? "pending" : ""}`}>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="font-semibold text-naija-dark">{STAGE_LABELS[stage]}</div>
                    {evt && <div className="text-xs text-naija-dark/60">{new Date(evt.at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</div>}
                  </div>
                  {evt?.by && <div className="text-xs text-naija-dark/70 mt-0.5">by {evt.by}</div>}
                  {evt?.note && <div className="text-sm text-naija-dark/80 mt-1">{evt.note}</div>}
                  {evt?.lat && evt?.lng && (
                    <div className="text-xs text-naija-green mt-1 font-mono">📍 {evt.lat.toFixed(4)}, {evt.lng.toFixed(4)} (live rider)</div>
                  )}
                </div>
              );
            })}
          </div>

          {order.livestreamUrl && (
            <div className="mt-8 rounded-2xl bg-naija-dark text-white p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-naija-gold/30 grid place-items-center">🎥</div>
              <div>
                <div className="font-semibold">Slaughter livestream ready</div>
                <div className="text-sm text-white/80">Private link — share with family in-country or diaspora.</div>
              </div>
              <a href={order.livestreamUrl} className="btn-gold ml-auto">Watch clip</a>
            </div>
          )}
        </div>

        {/* Right rail */}
        <aside className="space-y-5">
          <div className="card p-5 text-center">
            <img src={qrDataUrl} alt="QR code" className="mx-auto" />
            <div className="text-xs text-naija-dark/70 mt-2">Scan to share live updates</div>
          </div>
          <div className="card p-5">
            <div className="label-xs mb-2">Customer</div>
            <div className="font-semibold text-naija-dark">{order.customer.name}</div>
            <div className="text-sm text-naija-dark/70">{order.customer.phone}</div>
            {order.customer.email && <div className="text-sm text-naija-dark/70">{order.customer.email}</div>}

            <div className="divider my-4" />
            <div className="label-xs mb-2">Delivery</div>
            <div className="text-sm text-naija-dark/80">
              {order.delivery.mode === "sadaqah_only"
                ? "100% Sadaqah — you'll receive evidence photos & list of beneficiaries."
                : <>{order.delivery.address}, {order.delivery.lga}, {order.delivery.state}<br />Window: {order.delivery.window}</>}
            </div>

            <div className="divider my-4" />
            <div className="label-xs mb-2">Distribution</div>
            {order.beneficiaries && (
              <ul className="text-sm text-naija-dark/80 space-y-1">
                <li>🏠 Household: {order.beneficiaries.household || "—"}</li>
                <li>👨‍👩‍👧 Family: {order.beneficiaries.familyFriends.join(", ") || "—"}</li>
                <li>🤲 Sadaqah: {order.beneficiaries.sadaqahOrg}</li>
              </ul>
            )}

            <div className="divider my-4" />
            <div className="label-xs mb-2">Payment</div>
            <div className="text-sm text-naija-dark/80">
              {formatNaira(order.totalNGN)} — ref <span className="font-mono">{order.paymentRef}</span>
            </div>
          </div>

          <div className="card p-5 bg-naija-cream">
            <div className="label-xs mb-2">Need help?</div>
            <div className="text-sm text-naija-dark/80">WhatsApp <span className="font-semibold">+234 800 HADAYA</span> — our Eid war-room is staffed 24/7 from 7 Dhul-Hijjah to 13 Dhul-Hijjah.</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
