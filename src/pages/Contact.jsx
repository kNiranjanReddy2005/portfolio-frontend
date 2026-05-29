import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { company } from "../data/siteData";
import { api } from "../services/api";

const initial = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.createContact(form);
      setForm(initial);
      navigate("/thank-you");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Contact Us</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">Let’s Talk & Collaborate</h1>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-2xl font-bold text-white">Get In Touch</h2>
          <div className="mt-6 space-y-4 text-slate-400">
            <p>{company.phone}</p>
            <p>{company.email}</p>
            <p>{company.address}</p>
          </div>
        </Card>
        <Card>
          <form onSubmit={submit} className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Input label="Full Name" name="name" value={form.name} onChange={update} />
              <Input label="Email Address" name="email" type="email" value={form.email} onChange={update} />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <Input label="Phone Number" name="phone" value={form.phone} onChange={update} />
              <Input label="Subject" name="subject" value={form.subject} onChange={update} required={false} />
            </div>
            <label className="grid gap-2 text-sm text-slate-300">
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                required
                rows="6"
                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-blue-400"
              />
            </label>
            {error && <p className="text-sm text-red-300">{error}</p>}
            <button disabled={loading} className="rounded-full bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-60">
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </Card>
      </section>
    </main>
  );
}

function Input({ label, required = true, ...props }) {
  return (
    <label className="grid gap-2 text-sm text-slate-300">
      {label}
      <input
        required={required}
        className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-blue-400"
        {...props}
      />
    </label>
  );
}
