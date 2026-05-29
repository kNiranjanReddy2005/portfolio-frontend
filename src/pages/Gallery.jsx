import { useState } from "react";

const images = Array.from({ length: 15 }, (_, index) => `/assets/gallery/img${index + 1}.jpeg`);

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Gallery</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">A Day at Briskode</h1>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, index) => (
          <button key={src} onClick={() => setActive(src)} className="aspect-video overflow-hidden rounded-2xl bg-white/5">
            <img src={src} alt={`Gallery ${index + 1}`} className="h-full w-full object-cover" />
          </button>
        ))}
      </section>
      {active && (
        <button className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-6" onClick={() => setActive(null)}>
          <img src={active} alt="Gallery preview" className="max-h-[85vh] max-w-full rounded-2xl object-contain" />
        </button>
      )}
    </main>
  );
}
