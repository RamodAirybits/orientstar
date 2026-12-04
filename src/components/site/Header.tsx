import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Search, Globe, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { label: "About", to: "/about" },
  { label: "Products", to: "/products", mega: true },
  { label: "Solutions", to: "/solutions" },
  { label: "Brands", to: "/brands" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Downloads", to: "/downloads" },
  { label: "Dealers", to: "/dealers" },
  { label: "Contact", to: "/contact" },
];

const MEGA_CATS = [
  ["Power Tools", "Hand Tools", "Welding Machines", "Generators"],
  ["Air Compressors", "Pressure Washers", "Water Pumps", "Garden Equipment"],
  ["Chain Saws", "Grass Cutters", "Tile Cutters", "Material Handling"],
  ["Safety Equipment", "Industrial Accessories", "Spare Parts", "Rental Fleet"],
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaRef = useRef<HTMLDivElement | null>(null);
  
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const scrolled = !isHomePage || isScrolled;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mega on outside click / Escape
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMega(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mega]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 140);
  };

  return (
    <header
      ref={megaRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b hairline shadow-[0_1px_0_rgba(0,0,0,0.02)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Logo className={scrolled ? "text-ink" : "text-white"} />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV.map((item) => {
            const isMega = !!item.mega;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={isMega ? openMega : undefined}
                onMouseLeave={isMega ? scheduleClose : undefined}
                onFocus={isMega ? openMega : undefined}
              >
                <Link
                  to={item.to}
                  aria-haspopup={isMega ? "true" : undefined}
                  aria-expanded={isMega ? mega : undefined}
                  onClick={(e) => {
                    // On touch/tablet, first tap opens the mega menu instead of navigating
                    if (isMega && !mega && window.matchMedia("(hover: none)").matches) {
                      e.preventDefault();
                      openMega();
                    }
                  }}
                  className={`px-3 xl:px-3.5 h-10 inline-flex items-center gap-1 rounded-full text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 ${
                    scrolled
                      ? `text-ink/80 hover:text-brand focus-visible:ring-offset-white ${isMega && mega ? "text-brand" : ""}`
                      : `text-white/85 hover:text-white focus-visible:ring-offset-transparent ${isMega && mega ? "text-white" : ""}`
                  }`}
                >
                  {item.label}
                  {isMega && (
                    <ChevronDown
                      className={`size-3.5 opacity-60 transition-transform duration-200 ${mega ? "rotate-180" : ""}`}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>


        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            className={`grid place-items-center size-9 sm:size-10 rounded-full transition-colors ${
              scrolled ? "hover:bg-surface text-ink" : "hover:bg-white/10 text-white"
            }`}
            aria-label="Search"
          >
            <Search className="size-4 sm:size-[18px]" />
          </button>
          <button
            className={`flex items-center gap-1.5 h-9 sm:h-10 px-2 sm:px-3 rounded-full text-xs font-medium transition-colors ${
              scrolled ? "hover:bg-surface text-ink" : "hover:bg-white/10 text-white"
            }`}
            aria-label="Language"
          >
            <Globe className="size-4" />
            <span className="hidden sm:inline">EN</span>
          </button>
          <Link
            to="/dealers"
            className={`hidden md:inline-flex items-center h-10 px-3 lg:px-4 rounded-full text-xs font-semibold transition-colors ${
              scrolled
                ? "border hairline text-ink hover:border-ink"
                : "border border-white/25 text-white hover:border-white"
            }`}
          >
            <span className="hidden lg:inline">Dealer Login</span>
            <span className="lg:hidden">Dealers</span>
          </Link>
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center h-10 px-3.5 lg:px-5 rounded-full bg-brand text-white text-xs font-semibold hover:bg-brand-deep transition-colors shadow-[0_10px_30px_-10px_var(--brand)] whitespace-nowrap"
          >
            <span className="hidden md:inline">Request Quote</span>
            <span className="md:hidden">Quote</span>
          </Link>
          <button
            className={`lg:hidden grid place-items-center size-9 sm:size-10 rounded-full ${
              scrolled ? "text-ink" : "text-white"
            }`}
            onClick={() => setOpen(true)}
            aria-label="Menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <div
        className={`hidden lg:block absolute inset-x-0 top-full transition-all duration-200 ${
          mega ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        onMouseEnter={openMega}
        onMouseLeave={scheduleClose}
        role="region"
        aria-label="Products menu"
      >
        {/* Invisible bridge to prevent hover gap flicker */}
        <div aria-hidden className="h-2 -mt-2" />
        <div className="bg-white/95 backdrop-blur-xl border-b hairline shadow-elevated">
          <div className="container-x grid grid-cols-4 gap-8 xl:gap-12 py-8 xl:py-10">
            {MEGA_CATS.map((col, i) => (
              <div key={i}>
                <div className="text-[10px] tracking-[0.2em] uppercase text-brand font-semibold mb-4">
                  Category {i + 1}
                </div>
                <ul className="space-y-1">
                  {col.map((c) => (
                    <li key={c}>
                      <Link
                        to="/products"
                        onClick={() => setMega(false)}
                        className="block -mx-2 px-2 py-2 rounded-md text-[15px] text-ink/80 font-medium transition-colors hover:text-brand hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                      >
                        {c}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-ink text-white animate-fade-in">
          <div className="container-x flex h-20 items-center justify-between">
            <Logo className="text-white" />
            <button onClick={() => setOpen(false)} className="grid place-items-center size-10">
              <X className="size-5" />
            </button>
          </div>
          <nav className="container-x mt-8 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-2xl font-display font-bold py-3 border-b border-white/10"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-6 h-12 grid place-items-center rounded-full bg-brand text-white font-semibold"
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
