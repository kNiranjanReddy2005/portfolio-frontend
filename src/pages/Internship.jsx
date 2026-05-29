import { useState } from "react";
import Card from "../components/Card";
import { internships } from "../data/siteData";
import { api } from "../services/api";

const applyUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfxKkwmyNSVtEsrNn1bB11l2fu9nWjfes0wUcGetM13cSRi3Q/viewform";

export default function Internship() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "Web Developer Internship", education: "", message: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await api.createInternship(form);
      setMessage("Inquiry submitted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="bg-ink">
      <section className="hero-grid px-4 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Internship Program</p>
        <h1 className="text-4xl font-black text-white md:text-6xl">Launch Your Career With Us</h1>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {internships.map((item) => (
            <Card key={item.title}>
              <h2 className="text-2xl font-bold text-white">{item.title}</h2>
              <p className="mt-4 text-slate-400">Duration: {item.duration}</p>
              <p className="text-slate-400">Fee: {item.fee}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-200">
                    {skill}
                  </span>
                ))}
              </div>
              <a href={applyUrl} target="_blank" rel="noreferrer" className="mt-7 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white">
                Apply Now
              </a>
            </Card>
          ))}
        </div>

        <Card className="mt-12">
          <h2 className="text-2xl font-bold text-white">Internship Inquiry</h2>
          <form onSubmit={submit} className="mt-6 grid gap-4 md:grid-cols-2">
            {["name", "email", "phone", "education"].map((field) => (
              <input
                key={field}
                name={field}
                required
                placeholder={field[0].toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-blue-400"
              />
            ))}
            <select
              name="course"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-blue-400"
            >
              {internships.map((item) => (
                <option key={item.title}>{item.title}</option>
              ))}
            </select>
            <button className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white">Submit Inquiry</button>
          </form>
          {message && <p className="mt-4 text-sm text-green-300">{message}</p>}
          {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        </Card>
      </section>
    </main>
  );
}
