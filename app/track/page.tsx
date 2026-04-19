"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TrackIndex() {
  const router = useRouter();
  const [ref, setRef] = useState("HDY-24001");
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="label-xs mb-2">Track</div>
      <h1 className="font-display text-4xl text-naija-dark">Where's my ram?</h1>
      <p className="text-naija-dark/70 mt-2">
        Enter your reference (e.g. <span className="font-mono">HDY-24001</span>) or scan the QR on your
        packaging label.
      </p>
      <div className="card p-5 mt-8 flex gap-3">
        <input
          value={ref}
          onChange={(e) => setRef(e.target.value)}
          placeholder="HDY-26XXXX"
          className="flex-1 rounded-xl border border-naija-dark/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-naija-green font-mono"
        />
        <button className="btn-primary" onClick={() => router.push(`/track/${ref.trim()}`)}>Track →</button>
      </div>
      <div className="mt-6 text-sm text-naija-dark/60">
        Demo references: <span className="font-mono">HDY-24001</span> · <span className="font-mono">HDY-24002</span> · <span className="font-mono">HDY-24003</span>
      </div>
    </div>
  );
}
