import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { Logo } from "./Logo";
import { useState } from "react";
import { sendEmail } from "@/lib/emailjs";

const cols = [
  {
    title: "Company",
    links: ["About", "Chairman's Message", "Careers", "News & Media", "Certifications", "Contact"],
  },
  {
    title: "Products",
    links: ["Power Tools", "Air Compressors", "Water Pumps", "Generators", "Welding Machines", "Garden Equipment"],
  },
  {
    title: "Solutions",
    links: ["Construction", "Agriculture", "Manufacturing", "Marine", "Oil & Gas", "Government"],
  },
  {
    title: "Support",
    links: ["Service Centers", "Warranty", "Spare Parts", "Downloads", "Dealer Login", "Rental Fleet"],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNewsStatus("sending");
    try {
      await sendEmail("newsletter", {
        subscriber_email: email,
        subject: "New Newsletter Subscription — Orient Star Website",
      });
      setNewsStatus("success");
      setEmail("");
    } catch {
      setNewsStatus("error");
    }
  };

  return (
    <footer className="bg-ink text-white">
      <div className="container-x pt-24 pb-10">
        {/* CTA Row */}
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 pb-16 border-b border-white/10">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-brand font-semibold mb-3">
              Newsletter
            </div>
            <h3 className="text-display text-4xl md:text-5xl max-w-lg">
              Industrial intelligence, delivered.
            </h3>
          </div>
          <form onSubmit={handleNewsletter} className="flex items-end">
            <div className="w-full">
              <label className="text-[11px] tracking-[0.2em] uppercase text-white/50">
                Your email
              </label>
              {newsStatus === "success" ? (
                <div className="mt-2 flex items-center gap-2 text-green-400 font-medium">
                  <CheckCircle2 className="size-5" /> Subscribed! Thanks for joining.
                </div>
              ) : (
                <div className="mt-2 flex items-center gap-3 border-b border-white/20 pb-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="flex-1 bg-transparent outline-none text-lg placeholder:text-white/30"
                  />
                  <button
                    type="submit"
                    disabled={newsStatus === "sending"}
                    className="grid place-items-center size-11 rounded-full bg-brand hover:bg-brand-deep transition-colors disabled:opacity-60"
                  >
                    <Send className="size-4" />
                  </button>
                </div>
              )}
              {newsStatus === "error" && (
                <p className="mt-1 text-xs text-red-400">Failed to subscribe. Please try again.</p>
              )}
            </div>
          </form>
        </div>

        {/* Main grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10 py-16">
          <div className="lg:col-span-2 space-y-6">
            <Logo className="text-white" />
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Sri Lanka's leading importer and distributor of industrial machinery, power tools and
              professional equipment. Trusted since 2008.
            </p>
            <div className="space-y-2.5 text-sm text-white/70">
              <div className="flex items-start gap-3">
                <MapPin className="size-4 text-brand mt-0.5 shrink-0" />
                No. 210, Thewatte Road, Ragama, Sri Lanka
              </div>
              <div className="flex items-center gap-3">
                <Phone className="size-4 text-brand shrink-0" />
                +94 11 295 1800 / +94 11 296 0595
              </div>
              <div className="flex items-center gap-3">
                <Mail className="size-4 text-brand shrink-0" />
                info@orientstar.lk
              </div>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-[11px] tracking-[0.25em] uppercase text-white/40 font-semibold mb-5">
                {c.title}
              </div>
              <ul className="space-y-3">
                {c.links.map((l) => {
                  let href = "/";
                  if (l === "Downloads") href = "/downloads";
                  if (l === "Careers") href = "/careers";
                  return (
                    <li key={l}>
                      <Link
                        to={href}
                        className="text-sm text-white/70 hover:text-white transition-colors"
                      >
                        {l}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-white/10">
          <div className="text-xs text-white/40">
            © 2026 Orient Star International (Pvt) Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid place-items-center size-10 rounded-full border border-white/10 hover:border-brand hover:bg-brand/10 transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
