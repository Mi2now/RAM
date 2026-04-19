import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-naija-cream/85 border-b border-naija-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-6 h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-naija-green text-white font-display font-bold">H</span>
          <span className="font-display text-xl text-naija-dark leading-none">
            Hadaya <span className="text-naija-green">NG</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-naija-dark/80 ml-4">
          <Link href="/packages" className="hover:text-naija-dark">Packages</Link>
          <Link href="/track" className="hover:text-naija-dark">Track Order</Link>
          <Link href="/dashboard" className="hover:text-naija-dark">My Hadaya</Link>
          <Link href="/operations" className="hover:text-naija-dark">Operations</Link>
          <Link href="/farmers" className="hover:text-naija-dark">Farmers</Link>
          <Link href="/about" className="hover:text-naija-dark">About</Link>
        </nav>
        <div className="flex items-center gap-2 ml-auto">
          <Link href="/track" className="btn-ghost hidden sm:inline-flex">Track</Link>
          <Link href="/packages" className="btn-primary">Order Ram</Link>
        </div>
      </div>
    </header>
  );
}
