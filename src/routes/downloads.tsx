import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Download, FileText, FileBadge, Settings, Filter } from "lucide-react";
import { getAllDownloads, DownloadCategory } from "../lib/data/downloads";
import { motion } from "framer-motion";

export const Route = createFileRoute("/downloads")({
  head: () => ({
    meta: [
      { title: "Downloads — Orient Star International" },
      { name: "description", content: "Download Catalogues, Manuals, Warranties, and Certificates." },
      { property: "og:title", content: "Downloads — Orient Star International" },
      { property: "og:description", content: "Access our comprehensive library of product manuals, certificates, and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DownloadsPage,
});

const CATEGORIES: { label: string; value: DownloadCategory | "All"; icon: React.ElementType }[] = [
  { label: "All Documents", value: "All", icon: Filter },
  { label: "Catalogues", value: "Catalogue", icon: FileText },
  { label: "Manuals", value: "Manual", icon: Settings },
  { label: "Warranties", value: "Warranty", icon: FileBadge },
  { label: "Certificates", value: "Certificate", icon: FileBadge },
];

function DownloadsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<DownloadCategory | "All">("All");

  const filteredItems = useMemo(() => {
    let items = getAllDownloads();
    if (selectedCategory !== "All") {
      items = items.filter((item) => item.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (item) => item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [search, selectedCategory]);

  return (
    <>
      <section className="pt-40 pb-16 bg-gradient-to-br from-surface via-white to-surface">
        <div className="container-x">
          <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">Resources Center</div>
          <h1 className="text-display text-5xl md:text-6xl max-w-4xl">
            Downloads & <span className="text-brand">Documentation.</span>
          </h1>
          <p className="mt-6 text-lg text-steel max-w-2xl leading-relaxed">
            Access our comprehensive library of product catalogues, operating manuals, warranty policies, and ISO certifications.
          </p>

          <div className="mt-10 max-w-xl relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-steel/50">
              <Search className="size-5" />
            </div>
            <input
              type="text"
              placeholder="Search by title or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-14 pl-12 pr-4 rounded-xl border hairline bg-white text-ink shadow-sm focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all placeholder:text-steel/40"
            />
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container-x">
          {/* Categories Tab */}
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b hairline hide-scrollbar overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.value;
              return (
                <button
                  key={cat.label}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`flex items-center gap-2 h-10 px-4 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-brand text-white shadow-sm"
                      : "bg-surface text-ink/70 hover:bg-surface-dark hover:text-ink"
                  }`}
                >
                  <Icon className="size-4 opacity-80" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Results Grid */}
          {filteredItems.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-grid place-items-center size-16 rounded-full bg-surface text-steel mb-4">
                <Search className="size-6" />
              </div>
              <h3 className="text-xl font-semibold">No documents found</h3>
              <p className="mt-2 text-steel">Try adjusting your search terms or category filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: (i % 10) * 0.05 }}
                  className="group flex flex-col bg-white border hairline rounded-2xl overflow-hidden hover:shadow-elevated hover:-translate-y-1 transition-all"
                >
                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="text-[10px] tracking-widest uppercase text-brand font-semibold px-2 py-1 rounded bg-brand/10 inline-block">
                        {item.category}
                      </div>
                      <div className="text-xs text-steel font-medium">{item.size}</div>
                    </div>
                    
                    <h3 className="text-display text-xl leading-tight mb-3 group-hover:text-brand transition-colors">
                      <Link to={`/downloads/$downloadId`} params={{ downloadId: item.id }} className="focus:outline-none">
                        <span className="absolute inset-0 z-10" />
                        {item.title}
                      </Link>
                    </h3>
                    
                    <p className="text-sm text-steel leading-relaxed line-clamp-3 mb-4 flex-1">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t hairline mt-auto">
                      <span className="text-xs text-steel/70">{item.date}</span>
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-brand">
                        <Download className="size-4" />
                        <span className="hidden sm:inline">Download PDF</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
