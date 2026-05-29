import { Link, useParams } from "react-router-dom";
import Card from "../components/Card";
import { products } from "../data/siteData";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <main className="grid min-h-[70vh] place-items-center bg-ink px-4 text-center">
        <div>
          <h1 className="text-4xl font-bold text-white">Product not found</h1>
          <Link to="/services" className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 text-white">
            Back to Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-ink">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-24 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Product Details</p>
          <h1 className="text-4xl font-black text-white md:text-6xl">{product.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{product.subtitle}</p>
          <p className="mt-5 text-slate-400">{product.description}</p>
          <a href={product.demo} className="mt-8 inline-block rounded-full bg-blue-600 px-7 py-3 font-semibold text-white">
            Request Demo
          </a>
        </div>
        <Card>
          <h2 className="text-2xl font-bold text-white">Key Features</h2>
          <div className="mt-6 grid gap-3">
            {product.features.map((feature) => (
              <p key={feature} className="rounded-xl bg-white/5 p-4 text-slate-200">{feature}</p>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
}
