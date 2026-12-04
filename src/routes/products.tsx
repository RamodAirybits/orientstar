import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ArrowRight, Star, Zap } from "lucide-react";
import { getAllProducts, ProductCategory } from "../lib/data/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Orient Star International" },
      { name: "description", content: "Browse 5,000+ SKUs of professional power tools, generators, welding machines, compressors, pumps, and industrial accessories." },
      { property: "og:title", content: "Products — Orient Star International" },
      { property: "og:description", content: "5,000+ SKUs across 25+ world-class brands, all in one supplier." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

const CATEGORIES: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "crown", label: "Crown Tools" },
  { id: "hoist", label: "Hoists & Chain Blocks" },
  { id: "pallet", label: "Pallet Trucks" },
  { id: "cutter", label: "Tile Cutters" },
  { id: "pumps", label: "Pumps" },
  { id: "vacuum", label: "Vacuum Cleaners" },
  { id: "blower", label: "Air Blowers" },
  { id: "power", label: "Power Tools" },
  { id: "generators", label: "Generators" },
  { id: "welding", label: "Welding" },
  { id: "compressors", label: "Compressors" },
  { id: "garden", label: "Garden" },
  { id: "hand", label: "Hand Tools" },
];

function ProductsPage() {
  const [active, setActive] = useState<ProductCategory | "all">("all");
  const [q, setQ] = useState("");

  const allProducts = useMemo(() => getAllProducts(), []);

  const filtered = useMemo(() => {
    let items = allProducts;
    if (active !== "all") {
      items = items.filter((p) => p.cat === active);
    }
    if (q.trim()) {
      const term = q.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term) ||
          p.code.toLowerCase().includes(term) ||
          p.specs.some((spec) => spec.toLowerCase().includes(term))
      );
    }
    return items;
  }, [active, q, allProducts]);

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 bg-gradient-to-br from-surface via-white to-surface">
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Product catalog</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-3xl">
            5,000+ SKUs. 25+ brands. <span className="text-brand">One supplier.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            Professional-grade equipment from the world's most trusted manufacturers — filtered, priced and in stock for Sri Lankan operators.
          </p>

          {/* Search */}
          <div className="mt-10 flex flex-col md:flex-row gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-steel" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search 5,000+ products, brands, SKUs…"
                className="w-full h-14 pl-11 pr-4 rounded-full border hairline bg-white outline-none focus:border-brand transition-colors"
              />
            </div>
            <button className="h-14 px-6 rounded-full bg-ink text-white font-semibold inline-flex items-center gap-2 hover:bg-brand transition-colors">
              <Filter className="size-4" /> Filters
            </button>
          </div>
        </div>
      </section>

      {/* Category chips */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-xl border-b hairline shadow-xs">
        <div className="container-x py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`h-9 px-4 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${active === c.id
                    ? "bg-ink text-white shadow-xs"
                    : "bg-surface border hairline text-ink/70 hover:text-ink hover:bg-white hover:border-ink/40"
                  }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container-x">
          <div className="flex items-baseline justify-between mb-8">
            <div className="text-steel text-sm">
              Showing <span className="text-ink font-semibold">{filtered.length}</span> of {allProducts.length} products
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-steel">
              Sort by <span className="text-ink font-semibold">Featured</span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-24 text-center text-steel">
              No products match your search. Try clearing filters.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                  className="group rounded-3xl border hairline overflow-hidden bg-white hover:shadow-elevated transition-all duration-500"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <img src={p.img} alt={p.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    {p.tag && (
                      <div className="absolute top-4 left-4 px-3 h-7 rounded-full bg-brand text-white text-[10px] font-bold tracking-wider uppercase inline-flex items-center gap-1">
                        {p.tag === "New" ? <Zap className="size-3" /> : <Star className="size-3" />}
                        {p.tag}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[10px] tracking-[0.1em] uppercase font-semibold">
                      <span className="bg-surface px-1.5 py-0.5 rounded border hairline text-ink font-mono">{p.code || "NO-CODE"}</span>
                      <span className="text-steel">{p.brand}</span>
                    </div>
                    <div className="mt-3 text-lg font-display font-bold leading-tight min-h-[3.25rem]">{p.name}</div>

                    <ul className="mt-4 space-y-1.5 mb-2">
                      {p.specs.map((spec, idx) => (
                        <li key={idx} className="text-xs text-steel flex items-center gap-2">
                          <span className="size-1 rounded-full bg-brand/60 shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center justify-end border-t hairline pt-4">
                      <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:gap-2 transition-all">
                        Enquire <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface">
        <div className="container-x text-center">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Can't find it?</div>
          <h2 className="text-display text-4xl md:text-5xl max-w-3xl mx-auto">
            Our catalog is deeper than the web. Ask our specialists.
          </h2>
          <p className="mt-6 text-steel max-w-xl mx-auto leading-relaxed">
            Custom specs, bulk pricing, project quotations and imports on request — we source what standard channels don't.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)]"
          >
            Request a quote
            <span className="grid place-items-center size-9 rounded-full bg-white/15">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
