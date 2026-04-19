import Link from "next/link";
import { PACKAGES, formatNaira } from "@/lib/packages";

export const metadata = { title: "Packages — Hadaya NG" };

export default function PackagesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="label-xs mb-2">Packages</div>
      <h1 className="font-display text-4xl text-naija-dark">Choose your Qurbani.</h1>
      <p className="text-naija-dark/70 mt-2 max-w-2xl">
        All packages include live veterinary certification, halal slaughter, hygienic
        packaging, cold-chain delivery, and the Sunnah 1/3-1/3-1/3 distribution — unless
        you override it at checkout.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {PACKAGES.map((p) => (
          <div key={p.id} className="card p-6 flex flex-col">
            <div className="flex items-center justify-between">
              <span className="chip">{p.livestock}</span>
              {p.badge && <span className="chip !bg-naija-gold/15 !text-naija-dark">{p.badge}</span>}
            </div>
            <div className="font-display text-2xl text-naija-dark mt-3">{p.name}</div>
            {p.highlight && <div className="text-xs text-naija-green font-medium mt-0.5">{p.highlight}</div>}
            <div className="text-sm text-naija-dark/70 mt-1">
              {p.weightKg[0]}–{p.weightKg[1]} kg • ~{p.servings} servings
            </div>
            <div className="font-display text-3xl text-naija-green mt-4">{formatNaira(p.priceNGN)}</div>
            <ul className="mt-4 space-y-2 text-sm text-naija-dark/80">
              {p.inclusions.map((x, i) => <li key={i}>• {x}</li>)}
            </ul>
            <div className="divider my-5" />
            <div className="text-xs text-naija-dark/60">
              Default split — You {p.distribution.household}% · Family {p.distribution.family}% · Sadaqah {p.distribution.sadaqah}%
            </div>
            <Link href={`/order?pkg=${p.id}`} className="btn-primary mt-5 self-start">Order {p.name}</Link>
          </div>
        ))}
      </div>

      <div className="mt-14 card p-8 bg-naija-dark text-white">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <div className="label-xs text-white/70">Mosque / Company bulk</div>
            <h2 className="font-display text-3xl mt-1">Ordering 10+ rams?</h2>
            <p className="text-white/80 mt-2">
              Discounts from 10 units. Dedicated account manager, branded coolers,
              customised Sadaqah distribution across LGAs and IDP camps.
            </p>
          </div>
          <div className="flex gap-3 md:justify-end">
            <Link href="/operations" className="btn-gold">Request bulk quote</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
