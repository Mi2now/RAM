"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PACKAGES, formatNaira } from "@/lib/packages";

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-naija-dark/60">Loading checkout…</div>}>
      <OrderInner />
    </Suspense>
  );
}

function OrderInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const initialPkg = sp.get("pkg") ?? PACKAGES[0].id;

  const [packageId, setPackageId] = useState(initialPkg);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const pkg = useMemo(() => PACKAGES.find(p => p.id === packageId) ?? PACKAGES[0], [packageId]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    deliveryMode: "home" as "home" | "pickup" | "sadaqah_only" | "split",
    address: "",
    lga: "AMAC",
    state: "FCT",
    window: "Eid Day, 10:00–14:00",
    household: "",
    familyFriends: "",
    sadaqahOrg: "Gwagwalada IDP Camp",
    paymentMethod: "paystack" as "paystack" | "flutterwave" | "stripe" | "bank",
  });

  const update = (k: keyof typeof form, v: string) => setForm(s => ({ ...s, [k]: v }));

  async function submit() {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ packageId, ...form }),
    });
    const data = await res.json();
    router.push(`/track/${data.reference}?new=1`);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="label-xs mb-2">Checkout</div>
      <h1 className="font-display text-4xl text-naija-dark">Your Qurbani in 4 steps</h1>

      <div className="flex items-center gap-2 mt-6 mb-10">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className={`flex-1 h-1.5 rounded-full ${step >= (n as 1|2|3|4) ? "bg-naija-green" : "bg-naija-dark/10"}`} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-6 sm:p-8">
          {step === 1 && (
            <>
              <h2 className="font-display text-2xl text-naija-dark">1. Pick your package</h2>
              <div className="grid sm:grid-cols-2 gap-3 mt-5">
                {PACKAGES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPackageId(p.id)}
                    className={`text-left p-4 rounded-2xl border transition ${packageId === p.id ? "border-naija-green bg-naija-green/5" : "border-naija-dark/10 hover:border-naija-dark/25"}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-naija-dark">{p.name}</div>
                      <div className="text-naija-green font-semibold">{formatNaira(p.priceNGN)}</div>
                    </div>
                    <div className="text-xs text-naija-dark/60 mt-1">{p.livestock} • {p.weightKg[0]}–{p.weightKg[1]} kg • {p.servings} servings</div>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button className="btn-primary" onClick={() => setStep(2)}>Continue →</button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="font-display text-2xl text-naija-dark">2. Contact details</h2>
              <div className="grid sm:grid-cols-2 gap-4 mt-5">
                <Input label="Full name"   value={form.name}  onChange={v => update("name", v)} />
                <Input label="Phone"        value={form.phone} onChange={v => update("phone", v)} placeholder="+234..." />
                <Input label="Email (for certificate)" value={form.email} onChange={v => update("email", v)} />
                <Select label="Payment method" value={form.paymentMethod} onChange={v => update("paymentMethod", v as any)}
                  options={[
                    ["paystack", "Paystack — Cards / Transfer (NGN)"],
                    ["flutterwave", "Flutterwave — Cards / Mobile Money"],
                    ["stripe", "Stripe — USD / GBP (diaspora)"],
                    ["bank", "Bank transfer (Jaiz / GT / Access)"],
                  ]}
                />
              </div>
              <div className="mt-6 flex justify-between">
                <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" onClick={() => setStep(3)}>Continue →</button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="font-display text-2xl text-naija-dark">3. Delivery &amp; distribution</h2>
              <div className="grid sm:grid-cols-2 gap-4 mt-5">
                <Select label="Delivery mode" value={form.deliveryMode} onChange={v => update("deliveryMode", v as any)}
                  options={[
                    ["home", "Home delivery"],
                    ["pickup", "Pickup at Hadaya Cold Hub, Idu"],
                    ["split", "Split — part to me, part to Sadaqah"],
                    ["sadaqah_only", "100% Sadaqah (no delivery to me)"],
                  ]}
                />
                <Input label="Delivery window" value={form.window} onChange={v => update("window", v)} />
                {form.deliveryMode !== "sadaqah_only" && (
                  <>
                    <Input label="Address" value={form.address} onChange={v => update("address", v)} />
                    <Input label="LGA"     value={form.lga}     onChange={v => update("lga", v)} />
                    <Input label="State"   value={form.state}   onChange={v => update("state", v)} />
                  </>
                )}
                <Input label="Household beneficiary" value={form.household} onChange={v => update("household", v)} placeholder="E.g. Ibrahim family, 6 people" />
                <Input label="Family &amp; friends (comma)" value={form.familyFriends} onChange={v => update("familyFriends", v)} placeholder="Parents (Kano), Uncle (Wuse)..." />
                <Select label="Sadaqah partner" value={form.sadaqahOrg} onChange={v => update("sadaqahOrg", v)}
                  options={[
                    ["Gwagwalada IDP Camp", "Gwagwalada IDP Camp"],
                    ["Kuje Almajiri School", "Kuje Almajiri School"],
                    ["NEMA IDP Camp, Kuchingoro", "NEMA IDP Camp, Kuchingoro"],
                    ["Madinatul Ilmi Orphanage", "Madinatul Ilmi Orphanage"],
                    ["Surprise me — allocate by need", "Surprise me — allocate by need"],
                  ]}
                />
              </div>
              <div className="mt-6 flex justify-between">
                <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
                <button className="btn-primary" onClick={() => setStep(4)}>Review →</button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h2 className="font-display text-2xl text-naija-dark">4. Review &amp; confirm</h2>
              <div className="mt-5 space-y-3 text-sm">
                <Row k="Package" v={`${pkg.name} — ${pkg.livestock}`} />
                <Row k="Price"   v={formatNaira(pkg.priceNGN)} />
                <Row k="Customer" v={`${form.name || "—"} • ${form.phone || "—"}`} />
                <Row k="Delivery" v={`${form.deliveryMode.toUpperCase()} • ${form.window}`} />
                {form.deliveryMode !== "sadaqah_only" && <Row k="Address" v={`${form.address}, ${form.lga}, ${form.state}`} />}
                <Row k="Sadaqah partner" v={form.sadaqahOrg} />
                <Row k="Payment" v={form.paymentMethod.toUpperCase()} />
              </div>
              <div className="mt-6 text-xs text-naija-dark/60 leading-relaxed">
                By confirming, you authorise Hadaya NG Technologies Ltd to execute the Qurbani
                on your behalf per Shariah, FCT Veterinary Service, and NAFDAC guidelines.
                You'll receive an SMS/email with your QR tracking link instantly.
              </div>
              <div className="mt-6 flex justify-between">
                <button className="btn-ghost" onClick={() => setStep(3)}>← Back</button>
                <button className="btn-primary" onClick={submit}>Pay {formatNaira(pkg.priceNGN)} &amp; confirm →</button>
              </div>
            </>
          )}
        </div>

        {/* Summary */}
        <aside className="card p-6 h-fit sticky top-20">
          <div className="label-xs mb-1">Order summary</div>
          <div className="font-display text-xl text-naija-dark">{pkg.name}</div>
          <div className="text-sm text-naija-dark/60">{pkg.livestock} • {pkg.weightKg[0]}–{pkg.weightKg[1]} kg</div>
          <div className="font-display text-3xl text-naija-green mt-3">{formatNaira(pkg.priceNGN)}</div>
          <ul className="mt-4 space-y-2 text-sm text-naija-dark/80">
            {pkg.inclusions.slice(0, 5).map((x, i) => <li key={i}>• {x}</li>)}
          </ul>
          <div className="divider my-5" />
          <div className="text-xs text-naija-dark/60">
            Sunnah split: You {pkg.distribution.household}% · Family {pkg.distribution.family}% · Sadaqah {pkg.distribution.sadaqah}%
          </div>
        </aside>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block">
      <span className="label-xs">{label}</span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-naija-dark/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-naija-green"
      />
    </label>
  );
}
function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="block">
      <span className="label-xs">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-naija-dark/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-naija-green"
      >
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-naija-dark/5 pb-2">
      <span className="text-naija-dark/60">{k}</span>
      <span className="text-naija-dark font-medium text-right">{v}</span>
    </div>
  );
}
