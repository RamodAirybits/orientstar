import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, Users, Wrench, ShieldCheck } from "lucide-react";
import { Counter } from "@/components/site/Counter";
import warehouse from "@/assets/warehouse.jpg";
import construction from "@/assets/construction.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Orient Star International" },
      { name: "description", content: "Since 2008, Orient Star International has grown into Sri Lanka's leading importer and distributor of industrial machinery, tools and equipment." },
      { property: "og:title", content: "About — Orient Star International" },
      { property: "og:description", content: "Nearly two decades powering Sri Lankan industry. 25+ global brands, 300+ dealers, one trusted partner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const STATS = [
  { value: 18, suffix: "+", label: "Years in industry" },
  { value: 25, suffix: "+", label: "Global brand partners" },
  { value: 300, suffix: "+", label: "Nationwide dealers" },
  { value: 42000, suffix: " sq ft", label: "Central warehouse" },
];

const VALUES = [
  { icon: ShieldCheck, title: "Uncompromising quality", body: "Every product we distribute is factory-authorised, warranty-backed and technically supported end-to-end." },
  { icon: Wrench, title: "Engineering-first", body: "Our engineers are on the ground — from specification through commissioning and lifetime maintenance." },
  { icon: Users, title: "Partnership at scale", body: "We grow with our dealers, contractors and enterprise customers — never around them." },
  { icon: Globe2, title: "Global standards, local reach", body: "World-class equipment, delivered and serviced across every district in Sri Lanka." },
];

const MILESTONES = [
  { year: "2008", title: "Founded in Colombo", body: "Started as a specialist power-tool importer serving Sri Lanka's construction boom." },
  { year: "2012", title: "First factory partnerships", body: "Signed authorised distribution agreements with three tier-one global manufacturers." },
  { year: "2016", title: "Nationwide dealer network", body: "Expanded to 150+ dealers across all nine provinces." },
  { year: "2020", title: "Central warehouse", body: "Opened 42,000 sq ft distribution hub — largest of its kind in the region." },
  { year: "2024", title: "Industrial solutions", body: "Launched turnkey solutions division for enterprise, government and export projects." },
];

function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-surface via-white to-surface" />
        <div className="container-x grid lg:grid-cols-[1.2fr_1fr] gap-16 items-end">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">About Orient Star</div>
            <h1 className="text-display text-5xl md:text-7xl">
              Nearly two decades <span className="text-brand">powering</span> Sri Lankan industry.
            </h1>
            <p className="mt-6 text-lg text-steel max-w-xl leading-relaxed">
              Orient Star International is a group of companies dedicated to the import,
              distribution and lifetime support of the industrial machinery, tools and
              equipment that build a modern Sri Lanka.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elevated"
          >
            <img src={warehouse} alt="Orient Star central warehouse" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-80">Est. 2008 · Colombo</div>
              <div className="text-display text-2xl mt-1">Built for the long haul.</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-ink text-white">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-10">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-display text-5xl md:text-6xl">
                <Counter to={s.value} />{s.suffix}
              </div>
              <div className="mt-3 text-[11px] tracking-[0.3em] uppercase text-white/60">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-28">
        <div className="container-x grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[5/6] rounded-3xl overflow-hidden shadow-elevated">
            <img src={construction} alt="Construction site" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Our story</div>
            <h2 className="text-display text-4xl md:text-5xl">From a single showroom to a national infrastructure partner.</h2>
            <div className="mt-8 space-y-5 text-steel leading-relaxed">
              <p>Founded in 2008 to serve Sri Lanka's rapidly growing construction sector, Orient Star began by importing professional-grade power tools from a handful of European and Japanese manufacturers. Within five years, we had become the country's fastest-growing industrial distributor.</p>
              <p>Today, Orient Star International represents 25+ global brands across power tools, air compressors, generators, welding, water pumps, agricultural machinery and industrial accessories — supported by a 300+ strong dealer network and a factory-trained service organisation.</p>
              <p>We remain family-owned and independent — obsessed with the details that make the difference between selling a product and building a business relationship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 bg-surface">
        <div className="container-x">
          <div className="max-w-2xl mb-16">
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">What we stand for</div>
            <h2 className="text-display text-4xl md:text-5xl">Four principles. Zero compromise.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="p-8 md:p-10 rounded-3xl bg-white border hairline hover:shadow-elevated transition-shadow"
                >
                  <div className="grid place-items-center size-12 rounded-2xl bg-brand/10 text-brand">
                    <Icon className="size-6" />
                  </div>
                  <div className="text-display text-2xl mt-6">{v.title}</div>
                  <p className="mt-3 text-steel leading-relaxed">{v.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28">
        <div className="container-x">
          <div className="max-w-2xl mb-16">
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Milestones</div>
            <h2 className="text-display text-4xl md:text-5xl">A track record, not a promise.</h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-ink/10" />
            <div className="space-y-12">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-16 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"}`}
                >
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 size-3 rounded-full bg-brand ring-4 ring-white" />
                    <div className="text-brand font-display font-bold text-2xl">{m.year}</div>
                    <div className="text-display text-2xl mt-2">{m.title}</div>
                    <p className="mt-2 text-steel leading-relaxed">{m.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-ink text-white">
        <div className="container-x grid lg:grid-cols-[1.4fr_1fr] gap-12 items-end">
          <h2 className="text-display text-4xl md:text-6xl">Partner with the group behind Sri Lanka's industrial backbone.</h2>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors w-max"
          >
            Talk to our team
            <span className="grid place-items-center size-9 rounded-full bg-white/15 group-hover:bg-white/25">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
