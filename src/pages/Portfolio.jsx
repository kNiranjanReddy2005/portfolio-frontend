import { useState } from "react";
import Card from "../components/Card";
import { portfolio } from "../data/siteData";

const filters = ["All", "Web", "Enterprise", "Govt"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? portfolio : portfolio.filter((item) => item.category === filter);

  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Our Work</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">Crafting Digital Experiences</h1>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${filter === item ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((item) => (
            <Card key={item.title}>
              <p className="text-lg font-bold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-blue-300">{item.category}</p>
              <a href={item.link} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm font-semibold text-blue-400">
                View Project
              </a>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
