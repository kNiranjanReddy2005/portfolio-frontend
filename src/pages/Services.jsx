import { useState } from "react";
import Card from "../components/Card";
import FaqAccordion from "../components/FaqAccordion";
import SectionHeading from "../components/SectionHeading";
import { serviceGroups } from "../data/siteData";

export default function Services() {
  const [active, setActive] = useState("Development");
  const categories = Object.keys(serviceGroups);

  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Our Services</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">Comprehensive IT Solutions</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
          Technology services designed to transform businesses and drive measurable results.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                active === category ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceGroups[active].map((service) => (
            <Card key={service}>
              <h3 className="text-xl font-bold text-white">{service}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Strategic planning, polished UI, clean engineering, and reliable launch support.
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-ocean px-4 py-20">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <FaqAccordion />
      </section>
    </main>
  );
}
