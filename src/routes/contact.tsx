import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { sendEmail } from "../lib/emailjs";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Orient Star International" },
      { name: "description", content: "Get in touch with Orient Star International — Sri Lanka's leading industrial equipment supplier." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", requirements: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendEmail("contact", {
        from_name: form.name,
        from_company: form.company,
        from_email: form.email,
        from_phone: form.phone,
        message: form.requirements,
        subject: "New Quote Request — Orient Star Website",
      });
      setStatus("success");
      setForm({ name: "", company: "", email: "", phone: "", requirements: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="pt-40 pb-32">
      <div className="container-x grid lg:grid-cols-[1.1fr_1fr] gap-16">
        <div>
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">
            Contact
          </div>
          <h1 className="text-display text-5xl md:text-7xl">
            Let's build something serious.
          </h1>
          <p className="mt-6 text-lg text-steel max-w-lg leading-relaxed">
            Whether you're specifying equipment for a new project or need parts for tomorrow's
            shift, our team responds within one business day.
          </p>

          <div className="mt-12 space-y-6">
            {[
              { icon: MapPin, label: "Head Office", value: "No. 210, Thewatte Road, Ragama, Sri Lanka" },
              { icon: Phone, label: "Phone", value: "+94 11 295 1800 / +94 11 296 0595" },
              { icon: Mail, label: "Email", value: "info@orientstar.lk" },
              { icon: Clock, label: "Hours", value: "Mon–Fri 8:00–18:00 · Sat 9:00–14:00" },
            ].map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.label} className="flex gap-4 pb-6 border-b hairline">
                  <div className="grid place-items-center size-11 rounded-xl bg-brand/10 text-brand shrink-0">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <div className="text-[11px] tracking-widest uppercase text-steel font-semibold">
                      {r.label}
                    </div>
                    <div className="mt-1 font-medium">{r.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-8 md:p-10 rounded-3xl border hairline bg-surface h-max sticky top-28"
        >
          <div className="text-display text-3xl mb-8">Request a quote</div>

          {status === "success" ? (
            <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
              <div className="inline-grid place-items-center size-16 rounded-full bg-green-100 text-green-600 mb-4">
                <CheckCircle2 className="size-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Request Sent!</h4>
              <p className="text-sm text-steel">
                Thank you — our team will respond within one business day.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-medium text-brand hover:underline"
              >
                Send another request
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {[
                { label: "Full name", name: "name", type: "text", placeholder: "Your name" },
                { label: "Company", name: "company", type: "text", placeholder: "Company name" },
                { label: "Email", name: "email", type: "email", placeholder: "you@company.com" },
                { label: "Phone", name: "phone", type: "tel", placeholder: "+94 ..." },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-[11px] tracking-widest uppercase text-steel font-semibold">
                    {f.label}
                  </label>
                  <input
                    name={f.name}
                    type={f.type}
                    placeholder={f.placeholder}
                    required
                    value={form[f.name as keyof typeof form]}
                    onChange={handleChange}
                    className="mt-2 w-full h-12 px-4 rounded-xl border hairline bg-white outline-none focus:border-brand transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="text-[11px] tracking-widest uppercase text-steel font-semibold">
                  Requirements
                </label>
                <textarea
                  name="requirements"
                  rows={4}
                  placeholder="Tell us about your project or equipment needs"
                  value={form.requirements}
                  onChange={handleChange}
                  className="mt-2 w-full p-4 rounded-xl border hairline bg-white outline-none focus:border-brand transition-colors resize-none"
                />
              </div>
              {status === "error" && (
                <p className="text-sm text-red-500">Something went wrong. Please try again or email us directly.</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group w-full inline-flex items-center justify-center gap-3 h-14 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)] disabled:opacity-60"
              >
                {status === "sending" ? (
                  <><Loader2 className="size-4 animate-spin" /> Sending…</>
                ) : (
                  <>Send request <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
