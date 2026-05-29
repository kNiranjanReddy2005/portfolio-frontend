import Card from "../components/Card";
import SectionHeading from "../components/SectionHeading";
import { stats } from "../data/siteData";

export default function About() {
  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">About Us</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">Your Vision. Our Expertise.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
          Briskode Technology Pvt. Ltd. is a team of passionate innovators building software, websites, apps, and digital
          strategies that help brands grow with confidence.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 lg:grid-cols-2">
        <Card>
          <h2 className="text-3xl font-bold text-white">Our Story</h2>
          <p className="mt-5 leading-relaxed text-slate-400">
            We help brands stand out in a noisy digital world. From high-converting designs to performance-driven code,
            every solution is crafted to attract, engage, and convert users effortlessly.
          </p>
        </Card>
        <div className="grid gap-6 sm:grid-cols-2">
          {["Mission", "Vision", "Values", "Culture"].map((item) => (
            <Card key={item}>
              <h3 className="text-xl font-bold text-white">{item}</h3>
              <p className="mt-3 text-sm text-slate-400">Innovation, transparency, quality, and dependable execution.</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-ocean px-4 py-20">
        <SectionHeading eyebrow="Numbers" title="Growing With Every Project" />
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <p className="text-4xl font-black text-gradient-blue">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
