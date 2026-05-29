import { Link, NavLink, Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { company } from "../data/siteData";

const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Portfolio", "/portfolio"],
  ["Internship", "/internship"],
  ["Contact", "/contact"]
];

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-ink">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link to="/" className="text-xl font-black text-white">
            Bris<span className="text-gradient-blue">kode</span>
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            {nav.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `text-sm transition ${isActive ? "text-blue-400" : "text-slate-300 hover:text-white"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <Link to="/contact" className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500">
            Get Quote
          </Link>
        </nav>
      </header>

      <Outlet />

      <footer className="border-t border-white/10 bg-black px-4 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <h3 className="text-2xl font-black text-white">Briskode Technology Pvt. Ltd.</h3>
            <p className="mt-4 max-w-lg text-slate-400">
              Digital transformation partner for websites, mobile apps, software, eCommerce, cloud, and marketing.
            </p>
          </div>
          <div className="text-sm text-slate-400">
            <h4 className="mb-3 font-semibold text-white">Contact</h4>
            <p>{company.phone}</p>
            <p>{company.email}</p>
            <p className="mt-2">{company.address}</p>
          </div>
          <div className="text-sm text-slate-400">
            <h4 className="mb-3 font-semibold text-white">Links</h4>
            <div className="grid gap-2">
              <a href={company.social.facebook}>Facebook</a>
              <a href={company.social.linkedin}>LinkedIn</a>
              <a href={company.social.instagram}>Instagram</a>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={company.whatsapp}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-green-500 p-4 text-white shadow-glow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle />
      </a>
    </div>
  );
}
