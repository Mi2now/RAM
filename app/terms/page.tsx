export const metadata = { title: "Terms — Hadaya NG" };
export default function Terms() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="font-display text-4xl text-naija-dark">Terms of Service</h1>
      <p className="text-naija-dark/80 mt-4">
        By placing an order on Hadaya NG, you appoint us as your agent to purchase
        a Shariah-compliant animal, execute the slaughter on your behalf, and deliver
        the meat per the distribution you select. You warrant that funds are lawfully
        yours and not derived from haram sources.
      </p>
      <h2 className="font-display text-2xl text-naija-dark mt-8">Refunds</h2>
      <p className="text-naija-dark/80 mt-2">
        Full refunds available until 6 Dhul-Hijjah. Between 7 Dhul-Hijjah and Eid morning,
        refunds are limited to the animal cost (service fees non-refundable). Post-Eid,
        no refunds — your intention has been fulfilled.
      </p>
      <h2 className="font-display text-2xl text-naija-dark mt-8">Force majeure</h2>
      <p className="text-naija-dark/80 mt-2">
        In the event of flood, curfew, or livestock-border closure (e.g. the 2024
        Niger Republic ban), Hadaya may substitute equivalent-grade animals or refund,
        at the customer's preference.
      </p>
    </div>
  );
}
