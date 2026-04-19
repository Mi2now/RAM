import Link from "next/link";
import { PACKAGES, formatNaira } from "@/lib/packages";

const FEATURES = [
  { title: "Certified livestock", body: "Every ram & cow is vetted by the FCT Veterinary Service — age, health and weight verified before you pay. Each animal carries a tamper-proof ear-tag and QR certificate." },
  { title: "Halal slaughter, witnessed", body: "Shariah-compliant slaughter by certified butchers — Qiblah-facing, sharp blade, Bismillah recited. You get a 30-second clip (or private livestream on Premium)." },
  { title: "Cold-chain butchery", body: "HACCP-aligned cutting room, stainless tables, 2–7 °C chillers, vacuum-sealed, batch-coded packs. No blood in your boot — ever." },
  { title: "Three-way distribution, automated", body: "We execute the Sunnah 1/3-1/3-1/3 split for you: household, family & friends, and Sadaqah — delivered, witnessed, and photographed." },
  { title: "Live QR tracking", body: "Scan the ram's tag to see live timeline, vet cert, butcher ID, packaging batch and rider location. Inspired by Saudi Adahi's IoT backbone." },
  { title: "Diaspora-ready", body: "Pay in NGN, USD, or GBP. Order from anywhere — we deliver to your family in Abuja, Kano, Kaduna, Lagos or donate on your behalf." },
];

const SOCIALS = [
  { handle: "@hadaya.ng", content: "Unboxing a Balami ram delivery — 70 servings, 22 cuts, vacuum-sealed. 0 mess." },
  { handle: "@ummyibrahim", content: "Best Sallah ever — livestream from Gwagwalada, Sadaqah photos from Kuje. Barakah." },
  { handle: "@aliyu_tech", content: "Scanned the QR, saw my ram's vet cert & rider live on map. This is Nigeria levelling up." },
];

export default function Page() {
  const featured = PACKAGES.slice(0, 3);
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-geo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="chip mb-5">
              🕌 Eid-el-Kabir 2026 — Dhul-Hijjah countdown active
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-naija-dark leading-[1.05] tracking-tight">
              Sallah, <span className="text-naija-green">solved.</span>
              <br />
              Pen to plate, to the poor.
            </h1>
            <p className="mt-5 text-lg text-naija-dark/80 max-w-xl leading-relaxed">
              Nigeria's first end-to-end Qurbani platform. Order a certified ram,
              watch the halal slaughter live, track every cut and pack, and let us
              deliver the Sunnah split — household, family, Sadaqah — across FCT,
              Lagos and 34 states. Inspired by the Saudi Adahi project, built in Abuja.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/packages" className="btn-primary">🐏 Choose your ram</Link>
              <Link href="/track" className="btn-ghost">Track my order</Link>
              <Link href="/operations" className="btn-gold">View ops dashboard</Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-lg">
              <Stat label="Rams processed" value="12,480+" />
              <Stat label="Sadaqah meals" value="296,000" />
              <Stat label="States served" value="36 + FCT" />
            </div>
          </div>

          {/* Animated demo card */}
          <div className="relative">
            <div className="card p-5 sm:p-6 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-naija-green/15 grid place-items-center">🐏</div>
                <div>
                  <div className="font-semibold text-naija-dark">Ram #NG-UDA-10317</div>
                  <div className="text-xs text-naija-dark/60">Family Uda • 42 kg • Katsina</div>
                </div>
                <span className="ml-auto chip">Live</span>
              </div>
              <div className="space-y-3">
                {[
                  { t: "Booked", d: "04:12 • Alhaji Musa", done: true },
                  { t: "Vet check passed — Dr. Sulaiman", d: "FCT-VET-2026-8811", done: true },
                  { t: "Halal slaughter", d: "Ustadh Isa Bello • 30-sec clip ready", done: true },
                  { t: "Butchery • 22 cuts in progress", d: "Gwagwalada Abattoir", active: true },
                  { t: "Cold-chain packaging (2–7 °C)", d: "Idu Cold Hub", pending: true },
                  { t: "Delivery to Asokoro", d: "Eid Day, 10–14:00", pending: true },
                ].map((row, i) => (
                  <div key={i} className={`relative pl-5 timeline-dot ${row.active ? "active" : row.pending ? "pending" : ""}`}>
                    <div className="text-sm font-medium text-naija-dark">{row.t}</div>
                    <div className="text-xs text-naija-dark/60">{row.d}</div>
                  </div>
                ))}
              </div>
              <div className="divider my-4" />
              <div className="flex items-center justify-between text-xs text-naija-dark/70">
                <span>Scan QR to verify & stream</span>
                <span className="font-mono">HDY-24001</span>
              </div>
            </div>
            <div className="absolute -z-10 -right-6 -bottom-6 w-40 h-40 rounded-full bg-naija-gold/30 blur-2xl" />
            <div className="absolute -z-10 -left-10 -top-10 w-52 h-52 rounded-full bg-naija-green/20 blur-3xl" />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-naija-dark/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-center text-xs font-semibold text-naija-dark/70 uppercase tracking-wider">
          <div>FCT Veterinary Service</div>
          <div>NAFDAC Compliant</div>
          <div>HACCP Cold Chain</div>
          <div>JAKIM-aligned Halal SOPs</div>
          <div>JAIZ Halal Partner</div>
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
          <div>
            <div className="label-xs mb-2">Packages</div>
            <h2 className="font-display text-3xl sm:text-4xl text-naija-dark">Built for every household &amp; every budget</h2>
          </div>
          <Link href="/packages" className="text-naija-green font-semibold">See all 6 packages →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <div key={p.id} className="card p-6 flex flex-col">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm text-naija-dark/60">{p.livestock}</div>
                {p.badge && <span className="chip">{p.badge}</span>}
              </div>
              <div className="font-display text-2xl text-naija-dark">{p.name}</div>
              <div className="text-sm text-naija-dark/70 mt-1">{p.weightKg[0]}–{p.weightKg[1]} kg • ~{p.servings} servings</div>
              <div className="mt-4 font-display text-3xl text-naija-green">{formatNaira(p.priceNGN)}</div>
              <ul className="mt-4 space-y-2 text-sm text-naija-dark/80">
                {p.inclusions.slice(0, 4).map((x, i) => <li key={i}>• {x}</li>)}
              </ul>
              <Link href={`/order?pkg=${p.id}`} className="btn-primary mt-6 self-start">Order this</Link>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white border-y border-naija-dark/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div>
              <div className="label-xs mb-2">Why Hadaya</div>
              <h2 className="font-display text-3xl sm:text-4xl text-naija-dark">The Adahi standard, localised for Nigeria.</h2>
            </div>
            <p className="text-naija-dark/75 text-lg leading-relaxed self-end">
              Saudi Arabia's Adahi project processes 1M+ animals in 84 hours using IoT,
              AI slaughter counting, and automated weighing. We've distilled those
              principles into a platform that respects Nigeria's reality — Dei-Dei
              livestock, Gwagwalada abattoir, Idu cold storage, FRSC-partner logistics.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-6">
                <div className="font-display text-xl text-naija-dark mb-2">{f.title}</div>
                <p className="text-sm text-naija-dark/75 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="label-xs mb-2">How it works</div>
        <h2 className="font-display text-3xl sm:text-4xl text-naija-dark mb-10">Six steps, one Eid, zero stress.</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {["Pick package","Pay (₦ / $ / £)","We pick & vet ram","Halal slaughter live","Butchery & cold pack","Deliver + Sadaqah"].map((s, i) => (
            <div key={s} className="card p-5">
              <div className="text-4xl font-display text-naija-gold">0{i+1}</div>
              <div className="mt-2 font-semibold text-naija-dark">{s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL / UGC */}
      <section className="bg-naija-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="label-xs mb-2 text-white/60">From Sallah WhatsApp &amp; TikTok</div>
              <h2 className="font-display text-3xl sm:text-4xl">#HadayaNG is how Nigeria does Sallah now.</h2>
            </div>
            <p className="text-white/80 text-lg self-end">
              Unboxing videos, diaspora order stories, Sadaqah-day photos — real moments from real families across Kano, Abuja, Lagos, and London.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {SOCIALS.map((s, i) => (
              <div key={i} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="font-semibold text-naija-gold">{s.handle}</div>
                <p className="mt-2 text-white/85 text-sm leading-relaxed">"{s.content}"</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/packages" className="btn-gold">Start my Qurbani →</Link>
            <Link href="/about" className="btn-ghost !bg-white/10 !text-white !border-white/20">Read our story</Link>
          </div>
        </div>
      </section>

      {/* COUNTDOWN CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="card p-8 sm:p-10 bg-gradient-to-br from-naija-green to-naija-dark text-white">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <div className="label-xs text-white/70">Dhul-Hijjah 10, 1447 AH</div>
              <h3 className="font-display text-3xl sm:text-4xl mt-2">Ram inventory moves fast. Lock yours today.</h3>
              <p className="text-white/85 mt-2">Early-bird pricing until 15 Dhul-Qa'dah. Diaspora orders closing 72 hours before Eid.</p>
            </div>
            <Link href="/packages" className="btn-gold justify-self-start md:justify-self-end">Choose a package →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <div className="kpi-num">{value}</div>
      <div className="label-xs">{label}</div>
    </div>
  );
}
