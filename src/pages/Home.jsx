import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { portfolio, serviceGroups, stats } from "../data/siteData";

export default function Home() {
  const services = Object.values(serviceGroups).flat().slice(0, 6);

  return (
    <main>
      <section className="hero-grid px-4 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Digital Transformation Partner</p>
            <h1 className="max-w-4xl text-5xl font-black leading-tight text-white md:text-7xl">
              Welcome to <span className="text-gradient-blue">Briskode</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Your trusted partner in digital transformation. We deliver cost-effective, internationally standard websites,
              mobile apps, and eCommerce solutions tailored to your business needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-500">
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white hover:bg-white/10">
                View Work
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="glass rounded-3xl p-4">
              <div className="aspect-video rounded-2xl bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80')] bg-cover bg-center" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ocean px-4 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <p className="text-4xl font-black text-gradient-blue">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-wider text-slate-400">{stat.label}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-ink px-4 py-20">
        <SectionHeading eyebrow="Our Services" title="Comprehensive IT Solutions">
          From strategy to launch, we build digital systems that are clean, fast, and ready to scale.
        </SectionHeading>
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service}>
              <Card>
                <CheckCircle2 className="mb-5 text-blue-400" />
                <h3 className="text-xl font-bold text-white">{service}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Modern, responsive, secure, and performance-focused delivery for growing businesses.
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ocean px-4 py-20">
        <SectionHeading eyebrow="Trusted Clients" title="Built for Industry Leaders">
          A selection of businesses and organizations Briskode has partnered with.
        </SectionHeading>
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.slice(0, 8).map((item) => (
            <Card key={item.title}>
              <p className="text-lg font-bold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-blue-300">{item.category}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
