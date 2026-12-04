import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Wrench, Truck, GraduationCap, ShieldCheck, PackageCheck, Headphones, Clock, LineChart } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Orient Star International" },
      { name: "description", content: "Installation, warranty, spare parts, technical support, operator training and rental. Certified engineers, genuine parts, guaranteed uptime." },
      { property: "og:title", content: "Services — Orient Star International" },
      { property: "og:description", content: "Beyond the sale — Sri Lanka's most complete industrial equipment service organisation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  { icon: Wrench, title: "Installation & commissioning", body: "Site survey, mechanical installation, electrical connection, load testing and formal handover — by factory-certified engineers." },
  { icon: ShieldCheck, title: "Warranty administration", body: "Direct manufacturer warranty registration, claims processing and replacement parts logistics — you deal with us, not the factory." },
  { icon: PackageCheck, title: "Genuine spare parts", body: "42,000 sq ft warehouse holds 15,000+ line items of OEM spares. Same-day dispatch across the Western Province." },
  { icon: GraduationCap, title: "Operator training", body: "On-site and classroom training programmes for safe, productive operation — required by many corporate insurance policies." },
  { icon: Truck, title: "Rental fleet", body: "Short and long-term rental of generators, compressors, welding sets and cleaning equipment for project-based needs." },
  { icon: Headphones, title: "24/7 technical support", body: "Priority technical hotline for enterprise customers — engineers on call every day of the year." },
  { icon: Clock, title: "Preventive maintenance", body: "Contracted maintenance visits, condition monitoring and service reporting — dramatically reduce unplanned downtime." },
  { icon: LineChart, title: "Fleet management", body: "For customers with 20+ machines: barcoded asset tracking, service history, utilisation reporting." },
];

const PROCESS = [
  { step: "01", title: "Consultation", body: "We understand your operation, environment and constraints." },
  { step: "02", title: "Specification", body: "Right-size equipment recommendations backed by data." },
  { step: "03", title: "Supply & install", body: "Delivered, installed and commissioned to spec." },
  { step: "04", title: "Train & handover", body: "Operators trained, documentation delivered." },
  { step: "05", title: "Support & maintain", body: "Warranty, spares and preventive maintenance for the life of the asset." },
];

function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-gradient-to-br from-surface via-white to-surface">
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Services</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-4xl">
            Beyond the sale — <span className="text-brand">for the life of the machine.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            An equipment purchase is a decade-long commitment. Our service organisation exists to make sure that decade is a good one.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="pb-24">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                className="p-7 rounded-3xl border hairline bg-white hover:border-ink hover:shadow-elevated transition-all"
              >
                <div className="grid place-items-center size-11 rounded-2xl bg-brand/10 text-brand">
                  <Icon className="size-5" />
                </div>
                <div className="text-display text-xl mt-5">{s.title}</div>
                <p className="mt-2 text-steel leading-relaxed text-sm">{s.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-ink text-white">
        <div className="container-x">
          <div className="max-w-2xl mb-16">
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Our engagement</div>
            <h2 className="text-display text-4xl md:text-5xl">Five steps. One accountable partner.</h2>
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="text-brand font-display font-bold text-2xl">{p.step}</div>
                <div className="text-display text-lg mt-3">{p.title}</div>
                <p className="mt-2 text-white/60 text-sm leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SLA */}
      <section className="py-24">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Service commitments</div>
            <h2 className="text-display text-4xl md:text-5xl">Written SLAs. Enforced accountability.</h2>
            <p className="mt-6 text-steel leading-relaxed max-w-lg">
              Enterprise customers get formal service level agreements with defined response times, parts availability guarantees and monthly reporting.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "4h", v: "Priority response" },
              { k: "24h", v: "Standard on-site" },
              { k: "48h", v: "Genuine parts" },
              { k: "99%", v: "Fleet uptime" },
            ].map((s) => (
              <div key={s.k} className="p-8 rounded-3xl border hairline bg-surface">
                <div className="text-display text-5xl text-brand">{s.k}</div>
                <div className="mt-2 text-sm text-steel">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface">
        <div className="container-x text-center">
          <h2 className="text-display text-4xl md:text-5xl max-w-3xl mx-auto">Ready to put a service agreement in place?</h2>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)]"
          >
            Contact service desk
            <span className="grid place-items-center size-9 rounded-full bg-white/15">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
