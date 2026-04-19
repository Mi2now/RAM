export const metadata = { title: "Sadaqah & Zakat Policy — Hadaya NG" };

export default function ZakatPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="label-xs mb-2">Policy</div>
      <h1 className="font-display text-4xl text-naija-dark">Sadaqah &amp; Zakat Policy</h1>
      <p className="mt-4 text-naija-dark/80">
        Hadaya NG executes Qurbani (Udhiyah), Hady, Aqiqah, and discretionary
        Sadaqah on behalf of customers in line with the Qur'an, authentic Sunnah,
        and the rulings of mainstream madh-habs.
      </p>
      <h2 className="font-display text-2xl text-naija-dark mt-8">Distribution standard</h2>
      <p className="mt-2 text-naija-dark/80">
        Unless a customer overrides the split at checkout, every order follows the
        recommended Sunnah 1/3-1/3-1/3 division — for the household, for family &amp;
        friends, and for the poor (Sadaqah). Evidence (timestamped photos, beneficiary
        count, location) is attached to your certificate within 48 hours of Eid.
      </p>
      <h2 className="font-display text-2xl text-naija-dark mt-8">Our Sadaqah partners</h2>
      <ul className="mt-2 list-disc pl-5 text-naija-dark/80 space-y-1">
        <li>NEMA IDP Camps — Kuchingoro, Durumi (FCT)</li>
        <li>Kuje Almajiri School (FCT)</li>
        <li>Madinatul Ilmi Orphanage (FCT)</li>
        <li>Gwagwalada General Hospital maternity ward food relief</li>
        <li>Seasonal partners — Maiduguri Bakassi Camp, Sokoto Widows' Association</li>
      </ul>
      <h2 className="font-display text-2xl text-naija-dark mt-8">What we will never do</h2>
      <ul className="mt-2 list-disc pl-5 text-naija-dark/80 space-y-1">
        <li>Commingle customer funds with operating capital.</li>
        <li>Substitute a lower-grade animal without written consent.</li>
        <li>Carry unclaimed meat past 72 hours — excess is converted to Sadaqah.</li>
        <li>Work with abattoirs that have not been audited in the past 12 months.</li>
      </ul>
    </div>
  );
}
