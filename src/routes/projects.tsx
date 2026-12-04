import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import construction from "@/assets/construction.jpg";
import warehouse from "@/assets/warehouse.jpg";
import generators from "@/assets/generators.jpg";
import welding from "@/assets/welding.jpg";
import powerTools from "@/assets/power-tools.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Orient Star International" },
      { name: "description", content: "Selected projects — factories, hotels, ports, hospitals and government infrastructure powered by Orient Star equipment across Sri Lanka." },
      { property: "og:title", content: "Projects — Orient Star International" },
      { property: "og:description", content: "Equipment behind Sri Lanka's ambition. A portfolio of national infrastructure and enterprise installations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

const FILTERS = ["All", "Construction", "Manufacturing", "Hospitality", "Infrastructure", "Agriculture"];

const PROJECTS = [
  { title: "Colombo Port City — Tower 1 fit-out", cat: "Construction", location: "Colombo", year: "2024", scope: "Compressed air, welding & lifting equipment", img: construction, size: "large" },
  { title: "Trincomalee Fisheries Harbour upgrade", cat: "Infrastructure", location: "Trincomalee", year: "2024", scope: "Marine pumps & standby generators", img: generators, size: "small" },
  { title: "Hemas apparel plant, Katunayake", cat: "Manufacturing", location: "Katunayake", year: "2023", scope: "Screw compressors & PPM contract", img: warehouse, size: "small" },
  { title: "Cinnamon Grand refurbishment", cat: "Hospitality", location: "Colombo", year: "2023", scope: "Cleaning fleet & backup power", img: welding, size: "medium" },
  { title: "Kandy General Hospital wing", cat: "Infrastructure", location: "Kandy", year: "2023", scope: "250 kVA UPS-backed generators", img: generators, size: "medium" },
  { title: "Dilmah tea estate, Nuwara Eliya", cat: "Agriculture", location: "Nuwara Eliya", year: "2022", scope: "Irrigation pumps & grass cutter fleet", img: construction, size: "small" },
  { title: "MAS Intimates factory expansion", cat: "Manufacturing", location: "Biyagama", year: "2022", scope: "Compressed air ring main install", img: powerTools, size: "large" },
  { title: "Southern Expressway extension", cat: "Construction", location: "Matara", year: "2021", scope: "Site tools & concrete equipment", img: construction, size: "small" },
];

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const items = PROJECTS.filter((p) => filter === "All" || p.cat === filter);

  return (
    <>
      <section className="pt-40 pb-16 bg-gradient-to-br from-surface via-white to-surface">
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Selected projects</div>
          <h1 className="text-display text-5xl md:text-7xl max-w-4xl">
            Equipment behind <span className="text-brand">Sri Lanka's ambition.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            A portfolio of the factories, hotels, ports, hospitals and government installations that trust Orient Star for uptime.
          </p>

          {/* Filters */}
          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`h-10 px-5 rounded-full text-sm font-medium transition-colors ${
                  filter === f ? "bg-ink text-white" : "border hairline text-ink/70 hover:text-ink hover:border-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry */}
      <section className="py-16">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl border hairline bg-white hover:shadow-elevated transition-all ${
                  p.size === "large" ? "lg:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className={`relative overflow-hidden ${p.size === "large" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute top-5 left-5 px-3 h-7 rounded-full bg-white/95 text-ink text-[10px] font-bold tracking-widest uppercase inline-flex items-center">
                    {p.cat}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                    <div className="flex items-center gap-4 text-[11px] tracking-widest uppercase opacity-80 mb-3">
                      <span className="inline-flex items-center gap-1"><MapPin className="size-3" /> {p.location}</span>
                      <span className="inline-flex items-center gap-1"><Calendar className="size-3" /> {p.year}</span>
                    </div>
                    <h3 className={`text-display leading-tight ${p.size === "large" ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>
                      {p.title}
                    </h3>
                    <p className="mt-2 text-white/80 text-sm max-w-md">{p.scope}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-ink text-white">
        <div className="container-x grid lg:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <h2 className="text-display text-4xl md:text-5xl">Have a project on the drawing board?</h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors w-max group"
          >
            Discuss with a specialist
            <span className="grid place-items-center size-9 rounded-full bg-white/15 group-hover:bg-white/25">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
