import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Flame,
  Hammer,
  Shield,
  Truck,
  Award,
  Headphones,
  BadgeCheck,
  Package,
  ChevronDown,
  Star,
  Quote,
  Factory,
  Tractor,
  Ship,
  Fuel,
  Building2,
  Cog,
} from "lucide-react";
import heroImg from "@/assets/hero-industrial.jpg";
import warehouseImg from "@/assets/warehouse.jpg";
import powerImg from "@/assets/power-tools.jpg";
import constructionImg from "@/assets/construction.jpg";
import generatorsImg from "@/assets/generators.jpg";
import weldingImg from "@/assets/welding.jpg";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orient Star International — Industrial Equipment & Machinery, Sri Lanka" },
      {
        name: "description",
        content:
          "Sri Lanka's leading distributor of industrial machinery, power tools, generators, welding, air compressors and construction equipment. Trusted since 2008.",
      },
      { property: "og:title", content: "Orient Star International — Powering Industries" },
      {
        property: "og:description",
        content:
          "Genuine industrial equipment. Nationwide service. 25+ brands, 5000+ products, 300+ dealers island-wide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const CATEGORIES = [
  { name: "Power Tools", icon: Zap, count: 420, img: powerImg },
  { name: "Air Compressors", icon: Wind, count: 86, img: generatorsImg },
  { name: "Water Pumps", icon: Droplets, count: 152, img: warehouseImg },
  { name: "Welding Machines", icon: Flame, count: 74, img: weldingImg },
  { name: "Generators", icon: Zap, count: 68, img: generatorsImg },
  { name: "Hand Tools", icon: Hammer, count: 610, img: powerImg },
  { name: "Pressure Washers", icon: Droplets, count: 52, img: warehouseImg },
  { name: "Garden Equipment", icon: Wrench, count: 118, img: constructionImg },
];

const BRANDS = [
  "BOSCH", "MAKITA", "DEWALT", "MILWAUKEE", "KARCHER", "HONDA",
  "STANLEY", "INGCO", "TOTAL", "FLINT", "HITACHI", "HUSQVARNA",
];

const WHY = [
  { icon: BadgeCheck, title: "100% Genuine", text: "Direct from authorised manufacturers." },
  { icon: Shield, title: "Full Warranty", text: "Manufacturer-backed on every product." },
  { icon: Truck, title: "Islandwide Delivery", text: "300+ dealers across Sri Lanka." },
  { icon: Headphones, title: "Expert Support", text: "Technical specialists on standby." },
  { icon: Award, title: "25+ Brands", text: "The world's best, under one roof." },
  { icon: Package, title: "Bulk Orders", text: "Enterprise pricing for projects." },
];

const INDUSTRIES = [
  { name: "Construction", icon: Building2, img: constructionImg },
  { name: "Agriculture", icon: Tractor, img: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800&auto=format&fit=crop" },
  { name: "Manufacturing", icon: Factory, img: warehouseImg },
  { name: "Marine", icon: Ship, img: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=800&auto=format&fit=crop" },
  { name: "Oil & Gas", icon: Fuel, img: "https://images.unsplash.com/photo-1582103287241-2762adac6e1c?q=80&w=800&auto=format&fit=crop" },
  { name: "Automotive", icon: Cog, img: "https://images.unsplash.com/photo-1589139591461-71ff02a3a5f8?q=80&w=800&auto=format&fit=crop" },
  { name: "Government", icon: Shield, img: "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?q=80&w=800&auto=format&fit=crop" },
  { name: "Hospitality", icon: Award, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop" },
];

const TIMELINE = [
  { step: "01", title: "Consultation", text: "Free technical assessment of your project requirements." },
  { step: "02", title: "Selection", text: "Curated equipment recommendations from 25+ brands." },
  { step: "03", title: "Installation", text: "Certified engineers deploy and commission on-site." },
  { step: "04", title: "Training", text: "Operator training and safety certification programs." },
  { step: "05", title: "Maintenance", text: "Scheduled service to guarantee uptime." },
  { step: "06", title: "Support", text: "24/7 helpline and nationwide spare parts network." },
];

const PROJECTS = [
  { title: "Colombo Port City", tag: "Construction", img: constructionImg, tall: true },
  { title: "Kandy Manufacturing Plant", tag: "Industrial", img: warehouseImg, tall: false },
  { title: "Southern Expressway", tag: "Government", img: constructionImg, tall: false },
  { title: "Cinnamon Grand Refit", tag: "Hospitality", img: weldingImg, tall: true },
  { title: "Trincomalee Marine Base", tag: "Marine", img: generatorsImg, tall: false },
  { title: "Nuwara Eliya Estate", tag: "Agriculture", img: powerImg, tall: false },
];

const TESTIMONIALS = [
  {
    name: "Rohan Perera",
    role: "Project Director, Access Engineering",
    quote:
      "Orient Star has been our equipment partner for over a decade. Their technical team's depth and after-sales service is unmatched in Sri Lanka.",
  },
  {
    name: "Anushka Silva",
    role: "Operations Head, Brandix",
    quote:
      "From compressors to generators, every unit we've sourced has run flawlessly. Their nationwide service reach gives us real peace of mind.",
  },
  {
    name: "Kasun Fernando",
    role: "Owner, Fernando Agri Holdings",
    quote:
      "Genuine brands, fair prices, and their engineers actually understand our machines. That's why we don't go anywhere else.",
  },
];

const NEWS = [
  {
    tag: "Product Launch",
    title: "Bosch Professional GEN III lands in Sri Lanka",
    date: "Nov 2026",
    img: powerImg,
  },
  {
    tag: "Partnership",
    title: "Orient Star signs Kärcher distribution agreement",
    date: "Oct 2026",
    img: warehouseImg,
  },
  {
    tag: "Corporate",
    title: "New 42,000 sq ft service center opens in Ja-Ela",
    date: "Sep 2026",
    img: constructionImg,
  },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="bg-white text-ink overflow-x-hidden">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[720px] w-full overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0">
          <img
            src={heroImg}
            alt="Industrial warehouse"
            className="h-[120%] w-full object-cover"
            width={1920}
            height={1088}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 h-full container-x flex flex-col justify-end pb-24 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 text-white/70 text-xs tracking-[0.3em] uppercase mb-8"
          >
            <span className="h-px w-10 bg-brand" />
            Trusted industrial partner since 2008
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-display text-white text-[clamp(2.5rem,7vw,6.5rem)] max-w-5xl"
          >
            Powering Industries.
            <br />
            <span className="text-brand">Building the Future.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 text-white/75 text-lg md:text-xl max-w-xl leading-relaxed"
          >
            Sri Lanka's most trusted supplier of industrial machinery, power tools and heavy
            equipment — from 25+ world-class brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/products"
              className="group inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)]"
            >
              Explore Products
              <span className="grid place-items-center size-9 rounded-full bg-white/15 group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="size-4" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center h-14 px-7 rounded-full border border-white/25 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Request a Quote
            </Link>
            <Link
              to="/dealers"
              className="inline-flex items-center h-14 px-7 rounded-full text-white/80 font-medium hover:text-white"
            >
              Become a Dealer →
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10 backdrop-blur-md"
          >
            {[
              ["10,000+", "Customers"],
              ["25+", "Global Brands"],
              ["5,000+", "Products"],
              ["300+", "Dealers"],
            ].map(([v, l]) => (
              <div key={l} className="bg-black/40 px-6 py-6 md:py-7">
                <div className="text-display text-3xl md:text-4xl text-white">{v}</div>
                <div className="text-white/60 text-xs tracking-widest uppercase mt-2">{l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown className="size-4" />
        </motion.div>
      </section>

      {/* MARQUEE BRANDS */}
      <section className="border-y hairline bg-white py-8 overflow-hidden">
        <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={i}
              className="text-3xl md:text-4xl font-display font-black text-ink/25 hover:text-brand transition-colors tracking-tight"
            >
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-28 md:py-36 container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
              Product Categories
            </div>
            <h2 className="text-display text-4xl md:text-6xl">
              Everything industry demands.
              <br />
              <span className="text-steel">Under one roof.</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand"
          >
            View all categories
            <ArrowUpRight className="size-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-ink cursor-pointer"
              >
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 border border-white/0 group-hover:border-brand/60 rounded-3xl transition-colors" />
                <div className="relative h-full flex flex-col justify-between p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div className="grid place-items-center size-11 rounded-xl glass-dark">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-[11px] tracking-widest uppercase text-white/60">
                      {c.count} SKUs
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-[26px] font-display font-bold leading-tight">
                      {c.name}
                    </h3>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Browse range <ArrowRight className="size-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* WHY US — dark split */}
      <section className="bg-ink text-white py-28 md:py-36">
        <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/5]"
          >
            <img src={warehouseImg} alt="Warehouse" loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-2xl p-5">
              <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-1">
                Est. 2008
              </div>
              <div className="text-display text-2xl">42,000 sq ft central warehouse</div>
            </div>
          </motion.div>

          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
              Why Orient Star
            </div>
            <h2 className="text-display text-4xl md:text-5xl max-w-lg">
              The infrastructure of Sri Lankan industry.
            </h2>
            <p className="mt-6 text-white/60 max-w-lg leading-relaxed">
              For nearly two decades, we've engineered supply chains that keep the country's
              factories, farms and construction sites moving.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-3">
              {WHY.map((w, i) => {
                const Icon = w.icon;
                return (
                  <motion.div
                    key={w.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="group p-5 rounded-2xl border border-white/10 hover:border-brand/60 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="grid place-items-center size-10 rounded-xl bg-brand/15 text-brand mb-4">
                      <Icon className="size-5" />
                    </div>
                    <div className="font-display font-bold">{w.title}</div>
                    <div className="text-sm text-white/50 mt-1">{w.text}</div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-4 gap-4 pt-10 border-t border-white/10">
              {[
                { n: 18, s: "+", l: "Years" },
                { n: 300, s: "+", l: "Dealers" },
                { n: 5000, s: "+", l: "Products" },
                { n: 10000, s: "+", l: "Customers" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-display text-3xl md:text-4xl text-white">
                    <Counter to={s.n} suffix={s.s} />
                  </div>
                  <div className="text-[11px] tracking-widest uppercase text-white/40 mt-1">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-28 md:py-36 container-x">
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-16">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
              Featured Equipment
            </div>
            <h2 className="text-display text-4xl md:text-6xl">Built for the job site.</h2>
          </div>
          <div className="flex items-end gap-2 text-sm">
            {["All", "New", "Best Sellers", "Hot"].map((t, i) => (
              <button
                key={t}
                className={`h-10 px-5 rounded-full text-xs font-semibold border transition-colors ${
                  i === 0
                    ? "bg-ink text-white border-ink"
                    : "border-transparent text-ink/60 hover:text-ink hover:border-ink/20"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Bosch GSB 21-2 RCT", cat: "Impact Drill", badge: "NEW", img: powerImg },
            { name: "Kärcher HD 6/15 M", cat: "Pressure Washer", badge: "HOT", img: warehouseImg },
            { name: "Honda EU 22i Generator", cat: "2200W Inverter", badge: "BEST SELLER", img: generatorsImg },
            { name: "Makita DTW1002 Impact", cat: "Cordless Wrench", badge: "NEW", img: powerImg },
            { name: "Ingco Welding Inverter", cat: "MMA 200A", badge: "", img: weldingImg },
            { name: "DeWalt DCS577 Circular", cat: "60V FLEXVOLT", badge: "HOT", img: powerImg },
          ].map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group rounded-3xl border hairline overflow-hidden bg-white hover:shadow-elevated transition-all"
            >
              <div className="relative aspect-[4/3] bg-surface overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {p.badge && (
                  <span className="absolute top-4 left-4 h-7 px-3 inline-flex items-center rounded-full bg-brand text-white text-[10px] font-bold tracking-widest">
                    {p.badge}
                  </span>
                )}
                <button className="absolute top-4 right-4 grid place-items-center size-9 rounded-full glass-card text-ink hover:bg-white transition">
                  <Star className="size-4" />
                </button>
              </div>
              <div className="p-6">
                <div className="text-[11px] tracking-widest uppercase text-brand font-semibold">
                  {p.cat}
                </div>
                <h3 className="mt-2 text-lg font-display font-bold">{p.name}</h3>
                <div className="mt-5 flex items-center justify-between">
                  <div className="text-xs text-steel">Quote on request</div>
                  <button className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand">
                    View <ArrowUpRight className="size-3.5 group-hover/btn:rotate-45 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-surface py-28 md:py-36">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
              Industries We Serve
            </div>
            <h2 className="text-display text-4xl md:text-6xl">
              From breaking ground <span className="text-steel">to breaking records.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <motion.div
                  key={ind.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className="group relative aspect-square rounded-2xl border hairline flex flex-col justify-end p-6 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  <img 
                    src={ind.img} 
                    alt={ind.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                  
                  <div className="relative z-10 flex flex-col items-start text-white">
                    <div className="grid place-items-center size-10 rounded-full bg-white/20 backdrop-blur-md mb-4 group-hover:bg-brand transition-colors">
                      <Icon className="size-5" />
                    </div>
                    <div className="text-xl font-display font-bold">{ind.name}</div>
                    <div className="mt-3 h-px w-8 bg-brand group-hover:w-16 transition-all duration-500" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUTIONS TIMELINE */}
      <section className="py-28 md:py-36 container-x">
        <div className="max-w-2xl mb-20">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
            Industrial Solutions
          </div>
          <h2 className="text-display text-4xl md:text-6xl">
            A partnership,
            <br />
            <span className="text-steel">from spec to service.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand/60 via-ink/10 to-brand/60 md:-translate-x-1/2" />
          <div className="space-y-12 md:space-y-20">
            {TIMELINE.map((t, i) => (
              <motion.div
                key={t.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className={`pl-14 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                  <div className="text-display text-brand text-6xl md:text-7xl font-black opacity-30">
                    {t.step}
                  </div>
                  <h3 className="text-display text-3xl md:text-4xl mt-2">{t.title}</h3>
                  <p className="mt-4 text-steel max-w-md md:inline-block">{t.text}</p>
                </div>
                <div className="hidden md:block" />
                <div className="absolute left-4 md:left-1/2 top-4 md:top-1/2 -translate-y-0 md:-translate-y-1/2 md:-translate-x-1/2 grid place-items-center size-8 rounded-full bg-brand text-white font-bold text-xs ring-8 ring-white">
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-ink text-white py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
                Selected Projects
              </div>
              <h2 className="text-display text-4xl md:text-6xl max-w-2xl">
                Equipment behind Sri Lanka's ambition.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-white/20 hover:border-white text-sm font-semibold"
            >
              All projects <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4 auto-rows-[240px]">
            {PROJECTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={`group relative rounded-3xl overflow-hidden ${p.tall ? "row-span-2" : ""}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <span className="text-[10px] tracking-widest uppercase text-brand font-semibold">
                    {p.tag}
                  </span>
                  <h3 className="text-display text-2xl mt-1">{p.title}</h3>
                </div>
                <ArrowUpRight className="absolute top-5 right-5 size-5 text-white/0 group-hover:text-white transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 md:py-36 container-x">
        <div className="max-w-2xl mb-16">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
            Client Testimonials
          </div>
          <h2 className="text-display text-4xl md:text-6xl">
            Trusted by those <span className="text-steel">who build Sri Lanka.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative p-8 rounded-3xl border hairline bg-surface hover:bg-white hover:shadow-elevated transition-all"
            >
              <Quote className="size-10 text-brand/20 mb-4" />
              <p className="text-lg leading-relaxed text-ink/85">"{t.quote}"</p>
              <footer className="mt-6 pt-6 border-t hairline flex items-center gap-3">
                <div className="grid place-items-center size-11 rounded-full bg-ink text-white font-display font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display font-bold text-sm">{t.name}</div>
                  <div className="text-xs text-steel">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="size-3.5 fill-brand text-brand" />
                  ))}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section className="bg-surface py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col md:flex-row justify-between gap-6 mb-16">
            <div>
              <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-4">
                Latest News
              </div>
              <h2 className="text-display text-4xl md:text-6xl">From the newsroom.</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {NEWS.map((n, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-5">
                  <img
                    src={n.img}
                    alt={n.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="flex items-center gap-3 text-[11px] tracking-widest uppercase font-semibold">
                  <span className="text-brand">{n.tag}</span>
                  <span className="text-steel">{n.date}</span>
                </div>
                <h3 className="mt-3 text-2xl font-display font-bold group-hover:text-brand transition-colors">
                  {n.title}
                </h3>
                <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Read more <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-28 md:py-40 overflow-hidden bg-ink text-white">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 30%, var(--brand) 0%, transparent 40%), radial-gradient(circle at 80% 70%, var(--brand-deep) 0%, transparent 40%)`,
          }}
        />
        <div className="relative container-x text-center max-w-4xl mx-auto">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-6">
            Let's build something serious
          </div>
          <h2 className="text-display text-5xl md:text-7xl">
            Looking for industrial solutions?
          </h2>
          <p className="mt-6 text-white/60 text-lg max-w-2xl mx-auto">
            Talk to a specialist. Get a custom quote in 24 hours. Ship anywhere in Sri Lanka.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-glow"
            >
              Contact Sales
              <span className="grid place-items-center size-9 rounded-full bg-white/15">
                <ArrowRight className="size-4" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center h-14 px-7 rounded-full border border-white/25 hover:bg-white/10 font-semibold"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
