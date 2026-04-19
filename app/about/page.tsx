import Link from "next/link";

export const metadata = { title: "About — Hadaya NG" };

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="label-xs mb-2">Our story</div>
      <h1 className="font-display text-4xl text-naija-dark">Built in Abuja. Inspired by Makkah.</h1>
      <p className="mt-4 text-lg text-naija-dark/80 leading-relaxed">
        Every year at Hajj, the Kingdom of Saudi Arabia's <strong>Adahi</strong> project
        processes over a million sacrifices in 84 hours — with IoT-tagged animals,
        AI-based slaughter counting, automated weighing, and airtight cold-chain
        distribution to over 28 countries. It is, without argument, the gold standard.
      </p>
      <p className="mt-4 text-lg text-naija-dark/80 leading-relaxed">
        Nigeria, with 100+ million Muslims, deserves the same standard of worship,
        transparency, and dignity — especially at Eid-el-Kabir, when millions of
        families stretch every naira to fulfil this beloved Sunnah. Hadaya NG is our
        answer: a home-grown platform that brings the Adahi playbook to Dei-Dei, Gwagwalada,
        Kano, Lagos, and every corner of the Federation — while respecting our breeds
        (Balami, Uda, Yankasa, Sokoto Red, Kuri) and our customs.
      </p>

      <h2 className="font-display text-2xl text-naija-dark mt-10">What we operate</h2>
      <ul className="mt-3 space-y-2 text-naija-dark/85">
        <li>🏕️ Pre-Eid holding pens at Dei-Dei International Livestock Market (FCT)</li>
        <li>🔪 Two halal slaughter lines at Gwagwalada Modern Abattoir — 84 animals / hour</li>
        <li>❄️ 280-pallet cold hub at Idu Industrial — HACCP, 2–7 °C ambient, blast at -19 °C</li>
        <li>🛵 110+ insulated riders + 22 refrigerated vans for FCT, Lagos, Kano, Kaduna, PH</li>
        <li>🤲 Sadaqah partnerships with NEMA IDP camps, Kuje Almajiri Schools, and 11 orphanages</li>
      </ul>

      <h2 className="font-display text-2xl text-naija-dark mt-10">Who we answer to</h2>
      <ul className="mt-3 space-y-2 text-naija-dark/85">
        <li>📿 Shariah Board — 3 scholars (Maliki, Shafi'i, Hanbali) audit every SOP</li>
        <li>🏛️ FCT Veterinary Service &amp; NAFDAC — on-site inspection pre-Eid</li>
        <li>🧾 Jaiz Halal Certification — quarterly plant audits</li>
        <li>🔍 Grant Thornton Nigeria — annual financial &amp; distribution audit</li>
      </ul>

      <h2 className="font-display text-2xl text-naija-dark mt-10">Our principles</h2>
      <ol className="mt-3 space-y-2 text-naija-dark/85 list-decimal pl-5">
        <li><strong>Dignity first</strong> — for the animal, for the butcher, for the receiver.</li>
        <li><strong>Transparency on a tag</strong> — one QR = full history, zero guesswork.</li>
        <li><strong>Inclusive price ladders</strong> — from ₦195k Aqiqah to ₦780k Sultan Balami, plus 1/7 cow shares for young families.</li>
        <li><strong>Sadaqah is not an afterthought</strong> — it's 33% of every default order, witnessed and photographed.</li>
        <li><strong>Nigerian first, exportable second</strong> — lessons here will serve Kano, Maiduguri, Dakar, Nairobi next.</li>
      </ol>

      <div className="mt-12 card p-8 bg-gradient-to-br from-naija-green to-naija-dark text-white">
        <h3 className="font-display text-2xl">Become a founding customer</h3>
        <p className="mt-2 text-white/85">Early orders get locked-in Eid 2026 pricing, a free Hadaya storage cooler, and lifetime 5% off all future Qurbani.</p>
        <Link href="/packages" className="btn-gold mt-5 inline-flex">Choose a package →</Link>
      </div>
    </div>
  );
}
