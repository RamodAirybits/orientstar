import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Factory, Sprout, Ship, Zap, Hammer } from "lucide-react";
import construction from "@/assets/construction.jpg";
import warehouse from "@/assets/warehouse.jpg";
import generators from "@/assets/generators.jpg";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Industrial Solutions — Orient Star International" },
      { name: "description", content: "End-to-end industrial equipment solutions for construction, manufacturing, agriculture, marine and infrastructure operations across Sri Lanka." },
      { property: "og:title", content: "Industrial Solutions — Orient Star International" },
      { property: "og:description", content: "Engineered supply, from spec to service — for the industries that build Sri Lanka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SolutionsPage,
});

const INDUSTRIES = [
  { icon: Building2, title: "Construction", body: "Concrete, drilling, cutting, lifting and site power — full-site equipment packages for contractors of every scale.", img: construction },
  { icon: Factory, title: "Manufacturing", body: "Compressed air, welding, material handling and maintenance tooling for factories running 24/7.", img: warehouse },
  { icon: Sprout, title: "Agriculture & plantations", body: "Water pumps, generators, grass cutters, chainsaws and spraying equipment for estates and farms.", img: construction },
  { icon: Ship, title: "Marine & fisheries", body: "Marine-grade pumps, generators, corrosion-resistant tools for boat yards and coastal operations.", img: generators },
  { icon: Zap, title: "Utilities & infrastructure", body: "Large-frame generators, transformer maintenance kits and instrumentation for power and water utilities.", img: generators },
  { icon: Hammer, title: "Government & defence", body: "Public-sector procurement, tendering support and long-cycle maintenance contracts.", img: warehouse },
];

function SolutionsPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-gradient-to-br from-surface via-white to-surface">
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Industrial solutions</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-4xl">
            Engineered supply, <span className="text-brand">from spec to service.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            We don't just sell equipment — we specify, integrate, install, train and support. From single-site upgrades to nationwide fleet rollouts.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group rounded-3xl overflow-hidden border hairline bg-white hover:shadow-elevated transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={ind.img} alt={ind.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
                  <div className="absolute top-5 left-5 grid place-items-center size-11 rounded-2xl bg-white/95 text-brand">
                    <Icon className="size-5" />
                  </div>
                </div>
                <div className="p-7">
                  <div className="text-display text-2xl">{ind.title}</div>
                  <p className="mt-3 text-steel leading-relaxed text-sm">{ind.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Turnkey model */}
      <section className="py-24 bg-ink text-white">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Turnkey approach</div>
            <h2 className="text-display text-4xl md:text-5xl">One accountable partner across every stage of the project.</h2>
            <p className="mt-6 text-white/70 leading-relaxed max-w-lg">
              For enterprise and government projects, we bundle equipment specification, financing, installation, training and multi-year service into a single contract with a single point of accountability.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { k: "Spec", v: "Load calculations, energy modelling, code review" },
                { k: "Supply", v: "Direct-from-factory, bonded warehouse, project logistics" },
                { k: "Install", v: "Site works, mechanical, electrical, commissioning" },
                { k: "Service", v: "Warranty, spares, PPM contracts for 5–10 years" },
              ].map((s) => (
                <div key={s.k} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-brand font-display font-bold text-lg">{s.k}</div>
                  <div className="mt-1 text-sm text-white/70 leading-relaxed">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden"
          >
            <img src={construction} alt="Industrial project" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container-x text-center">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Let's engineer it together</div>
          <h2 className="text-display text-4xl md:text-5xl max-w-3xl mx-auto">
            Bring us your specification. Or bring us your problem.
          </h2>
          <p className="mt-6 text-steel max-w-xl mx-auto leading-relaxed">
            Our solutions engineers respond to enterprise enquiries within one business day.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)]"
          >
            Start a project
            <span className="grid place-items-center size-9 rounded-full bg-white/15">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
