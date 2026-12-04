import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, Globe2 } from "lucide-react";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands — Orient Star International" },
      { name: "description", content: "Authorised Sri Lankan distributor of Bosch, Makita, DeWalt, Milwaukee, Honda, Kärcher, Husqvarna and 20+ more global brands." },
      { property: "og:title", content: "Brands — Orient Star International" },
      { property: "og:description", content: "25+ world-class brand partners. One trusted Sri Lankan distributor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrandsPage,
});

const BRANDS = [
  { name: "Bosch", cat: "Power Tools", origin: "Germany", tier: "Premium" },
  { name: "Makita", cat: "Power Tools", origin: "Japan", tier: "Premium" },
  { name: "DeWalt", cat: "Power Tools", origin: "USA", tier: "Premium" },
  { name: "Milwaukee", cat: "Power Tools", origin: "USA", tier: "Premium" },
  { name: "Hilti", cat: "Construction", origin: "Liechtenstein", tier: "Premium" },
  { name: "Honda", cat: "Generators", origin: "Japan", tier: "Premium" },
  { name: "Kohler", cat: "Generators", origin: "USA", tier: "Premium" },
  { name: "Cummins", cat: "Generators", origin: "USA", tier: "Premium" },
  { name: "Kärcher", cat: "Cleaning", origin: "Germany", tier: "Premium" },
  { name: "Husqvarna", cat: "Garden", origin: "Sweden", tier: "Premium" },
  { name: "Stihl", cat: "Garden", origin: "Germany", tier: "Premium" },
  { name: "Grundfos", cat: "Pumps", origin: "Denmark", tier: "Premium" },
  { name: "DAB", cat: "Pumps", origin: "Italy", tier: "Standard" },
  { name: "Kaeser", cat: "Compressors", origin: "Germany", tier: "Premium" },
  { name: "Lincoln", cat: "Welding", origin: "USA", tier: "Premium" },
  { name: "Miller", cat: "Welding", origin: "USA", tier: "Premium" },
  { name: "Stanley", cat: "Hand Tools", origin: "USA", tier: "Standard" },
  { name: "Ingco", cat: "Hand Tools", origin: "China", tier: "Standard" },
  { name: "Total", cat: "Hand Tools", origin: "China", tier: "Standard" },
  { name: "Hitachi", cat: "Power Tools", origin: "Japan", tier: "Premium" },
  { name: "Flint", cat: "Industrial", origin: "China", tier: "Standard" },
  { name: "Ryobi", cat: "DIY", origin: "Japan", tier: "Standard" },
  { name: "Metabo", cat: "Power Tools", origin: "Germany", tier: "Premium" },
  { name: "Fluke", cat: "Instruments", origin: "USA", tier: "Premium" },
  { name: "Klein Tools", cat: "Hand Tools", origin: "USA", tier: "Premium" },
];

const PROMISES = [
  { icon: ShieldCheck, title: "Authorised distribution", body: "Every unit ships with manufacturer warranty, genuine serial numbers and factory-authenticated parts." },
  { icon: Award, title: "Certified service", body: "Factory-trained engineers, OEM diagnostic tools and same-week turnaround on covered repairs." },
  { icon: Globe2, title: "Direct-from-factory pricing", body: "Volume-backed relationships mean the best pricing in the market — for dealers and end customers alike." },
];

function BrandsPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-gradient-to-br from-surface via-white to-surface">
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Authorised distribution</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-4xl">
            25+ world-class brands. <span className="text-brand">One trusted partner.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            We represent the manufacturers you trust — with warranty, parts and factory-certified service delivered nationwide.
          </p>
        </div>
      </section>

      {/* Promises */}
      <section className="pb-16">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {PROMISES.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="p-8 rounded-3xl border hairline bg-white">
                <div className="grid place-items-center size-12 rounded-2xl bg-brand/10 text-brand">
                  <Icon className="size-6" />
                </div>
                <div className="text-display text-xl mt-6">{p.title}</div>
                <p className="mt-2 text-steel leading-relaxed text-sm">{p.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand grid */}
      <section className="py-20 bg-surface">
        <div className="container-x">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="text-display text-3xl md:text-4xl">The full line-up</h2>
            <div className="text-sm text-steel">{BRANDS.length} brands</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {BRANDS.map((b, i) => (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 10) * 0.03 }}
                className="group relative aspect-[4/3] rounded-2xl bg-white border hairline flex flex-col items-center justify-center p-5 hover:shadow-elevated hover:-translate-y-1 transition-all"
              >
                <div className="text-display text-xl md:text-2xl group-hover:text-brand transition-colors">{b.name}</div>
                <div className="mt-1 text-[10px] tracking-widest uppercase text-steel">{b.cat}</div>
                {b.tier === "Premium" && (
                  <div className="absolute top-3 right-3 size-1.5 rounded-full bg-brand" title="Premium tier" />
                )}
              </motion.div>
            ))}
          </div>
          <div className="mt-6 text-xs text-steel flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-brand" /> Premium tier · factory-authorised premium partner
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-ink text-white">
        <div className="container-x grid lg:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <h2 className="text-display text-4xl md:text-5xl">Looking for a specific brand or model?</h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors w-max group"
          >
            Check availability
            <span className="grid place-items-center size-9 rounded-full bg-white/15 group-hover:bg-white/25">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
