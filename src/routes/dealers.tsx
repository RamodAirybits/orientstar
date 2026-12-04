import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Percent, Headphones, Megaphone, Shield, Truck, GraduationCap, CheckCircle2, Loader2 } from "lucide-react";
import warehouse from "@/assets/warehouse.jpg";
import { useState } from "react";
import { sendEmail } from "../lib/emailjs";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/dealers")({
  head: () => ({
    meta: [
      { title: "Dealer Network — Orient Star International" },
      { name: "description", content: "Join Sri Lanka's largest industrial dealer network — 300+ partners island-wide. Enterprise pricing, marketing support, and full catalog access." },
      { property: "og:title", content: "Dealer Network — Orient Star International" },
      { property: "og:description", content: "Become an Orient Star authorised dealer. Grow with Sri Lanka's leading industrial group." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DealersPage,
});

const BENEFITS = [
  { icon: Percent, title: "Enterprise pricing", body: "Volume-based tier pricing across the entire Orient Star catalog. Better margins than any parallel channel." },
  { icon: Truck, title: "Nationwide logistics", body: "Same-day dispatch from Colombo, weekly consolidated deliveries to every district." },
  { icon: Megaphone, title: "Marketing co-op", body: "Point-of-sale materials, branded displays, digital assets and co-funded local campaigns." },
  { icon: GraduationCap, title: "Product training", body: "Quarterly product workshops and certification programmes for your sales and service teams." },
  { icon: Headphones, title: "Dedicated account manager", body: "One accountable point of contact — for pricing, availability, escalations and growth planning." },
  { icon: Shield, title: "Warranty & service backing", body: "We handle warranty logistics and technical support so you can focus on selling." },
];

const REGIONS = [
  { name: "Western Province", dealers: 92 },
  { name: "Central Province", dealers: 41 },
  { name: "Southern Province", dealers: 38 },
  { name: "Northern Province", dealers: 26 },
  { name: "North Western", dealers: 34 },
  { name: "Sabaragamuwa", dealers: 22 },
  { name: "Uva", dealers: 18 },
  { name: "Eastern Province", dealers: 25 },
  { name: "North Central", dealers: 19 },
];

function DealersPage() {
  const [form, setForm] = useState({ business: "", contact: "", email: "", phone: "", city: "", years: "", categories: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendEmail("dealer", {
        business_name: form.business,
        contact_person: form.contact,
        from_email: form.email,
        from_phone: form.phone,
        city: form.city,
        years_in_business: form.years,
        categories: form.categories,
        subject: "New Dealer Application — Orient Star Website",
      });
      setStatus("success");
      setForm({ business: "", contact: "", email: "", phone: "", city: "", years: "", categories: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={warehouse} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-surface via-white to-surface" />
        </div>
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Dealer network</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-4xl">
            Join Sri Lanka's largest <span className="text-brand">industrial dealer network.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            300+ authorised dealers from Jaffna to Matara. Better pricing, better support, better margins — because we grow when you grow.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#apply"
              className="group inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)]"
            >
              Apply to become a dealer
              <span className="grid place-items-center size-9 rounded-full bg-white/15">
                <ArrowRight className="size-4" />
              </span>
            </a>
            <button className="inline-flex items-center h-14 px-7 rounded-full border hairline font-semibold hover:border-ink">
              Dealer login
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-ink text-white">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { v: 300, s: "+", l: "Active dealers" },
            { v: 9, s: "", l: "Provinces covered" },
            { v: 24, s: "h", l: "Standard delivery" },
            { v: 15, s: "k+", l: "SKUs available" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-display text-5xl md:text-6xl">
                <Counter to={s.v} />{s.s}
              </div>
              <div className="mt-3 text-[11px] tracking-[0.3em] uppercase text-white/60">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container-x">
          <div className="max-w-2xl mb-16">
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Why partner with us</div>
            <h2 className="text-display text-4xl md:text-5xl">The most complete dealer programme in the industry.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                  className="p-8 rounded-3xl border hairline bg-white hover:shadow-elevated transition-shadow"
                >
                  <div className="grid place-items-center size-12 rounded-2xl bg-brand/10 text-brand">
                    <Icon className="size-6" />
                  </div>
                  <div className="text-display text-xl mt-6">{b.title}</div>
                  <p className="mt-2 text-steel leading-relaxed text-sm">{b.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="py-24 bg-surface">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">National coverage</div>
            <h2 className="text-display text-4xl md:text-5xl">A dealer within reach of every job site.</h2>
            <p className="mt-6 text-steel leading-relaxed max-w-lg">
              Whether you're specifying a machine in Colombo or replacing a part in Batticaloa, an Orient Star dealer is nearby — every province, every district.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {REGIONS.map((r) => (
              <div key={r.name} className="flex items-center justify-between p-5 rounded-2xl bg-white border hairline">
                <div className="flex items-center gap-3">
                  <MapPin className="size-4 text-brand" />
                  <span className="font-medium">{r.name}</span>
                </div>
                <span className="text-steel text-sm">{r.dealers} dealers</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="py-24">
        <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-16">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Become a dealer</div>
            <h2 className="text-display text-4xl md:text-5xl">Apply in under two minutes.</h2>
            <p className="mt-6 text-steel leading-relaxed max-w-lg">
              Tell us about your business. Our channel team responds within one business day with next steps.
            </p>
            <div className="mt-10 space-y-4">
              {[
                { k: "01", v: "Complete the application form" },
                { k: "02", v: "Channel team reviews within 1 business day" },
                { k: "03", v: "On-site visit & credit review" },
                { k: "04", v: "Onboarding, training & first shipment" },
              ].map((s) => (
                <div key={s.k} className="flex gap-4">
                  <div className="text-brand font-display font-bold text-xl w-10">{s.k}</div>
                  <div className="font-medium">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-10 rounded-3xl border hairline bg-surface h-max">
            <div className="text-display text-2xl mb-8">Dealer application</div>
            {status === "success" ? (
              <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="inline-grid place-items-center size-16 rounded-full bg-green-100 text-green-600 mb-4">
                  <CheckCircle2 className="size-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Application Submitted!</h4>
                <p className="text-sm text-steel">Our channel team will review and respond within one business day.</p>
                <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-brand hover:underline">Submit another</button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { l: "Business name", name: "business", t: "text", p: "Registered name" },
                    { l: "Contact person", name: "contact", t: "text", p: "Full name" },
                    { l: "Email", name: "email", t: "email", p: "you@business.lk" },
                    { l: "Phone", name: "phone", t: "tel", p: "+94 ..." },
                    { l: "City / District", name: "city", t: "text", p: "e.g. Kandy" },
                    { l: "Years in business", name: "years", t: "text", p: "e.g. 5" },
                  ].map((f) => (
                    <div key={f.l}>
                      <label className="text-[11px] tracking-widest uppercase text-steel font-semibold">{f.l}</label>
                      <input
                        name={f.name}
                        type={f.t}
                        placeholder={f.p}
                        required
                        value={form[f.name as keyof typeof form]}
                        onChange={handleChange}
                        className="mt-2 w-full h-12 px-4 rounded-xl border hairline bg-white outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <label className="text-[11px] tracking-widest uppercase text-steel font-semibold">Product categories of interest</label>
                  <textarea
                    name="categories"
                    rows={3}
                    placeholder="Power tools, generators, welding, etc."
                    value={form.categories}
                    onChange={handleChange}
                    className="mt-2 w-full p-4 rounded-xl border hairline bg-white outline-none focus:border-brand transition-colors resize-none"
                  />
                </div>
                {status === "error" && (
                  <p className="mt-3 text-sm text-red-500">Something went wrong. Please try again or email info@orientstar.lk directly.</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-6 w-full inline-flex items-center justify-center gap-3 h-14 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)] disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <><Loader2 className="size-4 animate-spin" /> Submitting…</>
                  ) : (
                    <>Submit application <ArrowRight className="size-4" /></>
                  )}
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
