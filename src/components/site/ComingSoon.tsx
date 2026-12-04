import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function ComingSoonPage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="pt-40 pb-32 container-x min-h-[80vh] flex items-center">
      <div className="max-w-3xl">
        <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-5">
          {eyebrow}
        </div>
        <h1 className="text-display text-5xl md:text-7xl">{title}</h1>
        <p className="mt-6 text-lg text-steel max-w-xl leading-relaxed">{description}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 h-14 pl-7 pr-3 rounded-full bg-brand text-white font-semibold hover:bg-brand-deep transition-colors shadow-[0_20px_50px_-15px_var(--brand)]"
          >
            Talk to sales
            <span className="grid place-items-center size-9 rounded-full bg-white/15">
              <ArrowRight className="size-4" />
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center h-14 px-7 rounded-full border hairline font-semibold hover:border-ink"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
