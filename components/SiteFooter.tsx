import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-naija-dark/10 bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-naija-green text-white font-display font-bold">H</span>
            <span className="font-display text-xl text-naija-dark">Hadaya NG</span>
          </div>
          <p className="text-sm text-naija-dark/70 leading-relaxed">
            From pen to plate to the poor. A halal-certified, veterinary-supervised
            Qurbani and Sadaqah platform built for Nigeria — headquartered in Abuja FCT.
          </p>
        </div>
        <div>
          <div className="label-xs mb-3">Platform</div>
          <ul className="space-y-2 text-sm text-naija-dark/80">
            <li><Link href="/packages">Packages</Link></li>
            <li><Link href="/track">Track Order</Link></li>
            <li><Link href="/dashboard">My Hadaya</Link></li>
            <li><Link href="/operations">Operations Dashboard</Link></li>
            <li><Link href="/farmers">Farmer / Vendor Portal</Link></li>
          </ul>
        </div>
        <div>
          <div className="label-xs mb-3">Trust & Compliance</div>
          <ul className="space-y-2 text-sm text-naija-dark/80">
            <li>NAFDAC &amp; FCT Veterinary Service supervised</li>
            <li>JAKIM-aligned Halal handling SOPs</li>
            <li>HACCP cold-chain (2–7 °C)</li>
            <li>ISO 22000 food safety roadmap</li>
            <li>SCUML / FRSC partner logistics</li>
          </ul>
        </div>
        <div>
          <div className="label-xs mb-3">Operations Hub</div>
          <p className="text-sm text-naija-dark/80 leading-relaxed">
            Dei-Dei International Livestock Market<br />
            Gwagwalada Modern Abattoir<br />
            Hadaya Cold Hub, Idu Industrial, Abuja FCT<br />
            <a href="tel:+2348000423292" className="text-naija-green font-medium">+234 800 HADAYA (0800 423292)</a>
          </p>
        </div>
      </div>
      <div className="border-t border-naija-dark/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs text-naija-dark/60">
          <div>© {new Date().getFullYear()} Hadaya NG Technologies Ltd. All rights reserved.</div>
          <div className="sm:ml-auto flex gap-4">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/zakat-policy">Sadaqah &amp; Zakat Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
