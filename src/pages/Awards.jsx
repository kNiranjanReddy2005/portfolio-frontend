const awards = [
  "Government of Odisha Recognition",
  "Government of India Recognition",
  "Startup Odisha Certificate",
  "Certificate from Gopalpur NAC",
  "Certificate from Ganjam NAC"
];

export default function Awards() {
  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Awards</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">Recognition & Success</h1>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 md:grid-cols-2 lg:grid-cols-3">
        {awards.map((award, index) => (
          <article key={award} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <img src={`/assets/awards/award${index + 1}.jpg`} alt={award} className="h-64 w-full bg-white object-contain p-4" />
            <h2 className="p-5 text-center text-lg font-bold text-blue-300">{award}</h2>
          </article>
        ))}
      </section>
    </main>
  );
}
