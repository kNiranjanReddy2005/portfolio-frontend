import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/siteData";

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.03]">
          <button
            className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-white"
            onClick={() => setOpen(open === index ? null : index)}
          >
            {faq.question}
            <ChevronDown className={`h-5 w-5 text-blue-400 transition ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index && <p className="px-5 pb-5 text-slate-400">{faq.answer}</p>}
        </div>
      ))}
    </div>
  );
}
