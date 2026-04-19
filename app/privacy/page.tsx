export const metadata = { title: "Privacy — Hadaya NG" };
export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 prose prose-lg">
      <h1 className="font-display text-4xl text-naija-dark">Privacy Policy</h1>
      <p className="text-naija-dark/80 mt-4">
        Hadaya NG Technologies Ltd (RC: pending) complies with the Nigeria Data
        Protection Act (NDPA) 2023. We collect the minimum data needed to execute
        your Qurbani — name, phone, email, delivery address, and payment reference.
      </p>
      <h2 className="font-display text-2xl text-naija-dark mt-8">What we store</h2>
      <ul className="list-disc pl-5 text-naija-dark/80 space-y-1 mt-2">
        <li>Contact details (encrypted at rest)</li>
        <li>Order, animal tag, vet cert, and distribution records (7 years for audit)</li>
        <li>Photos &amp; clips — household-only, shared only with you unless you opt in to social features</li>
      </ul>
      <h2 className="font-display text-2xl text-naija-dark mt-8">Your rights</h2>
      <p className="text-naija-dark/80 mt-2">
        Request access, correction, export, or deletion at <a className="text-naija-green" href="mailto:privacy@hadaya.ng">privacy@hadaya.ng</a>.
      </p>
    </div>
  );
}
