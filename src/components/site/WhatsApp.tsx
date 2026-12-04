import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/94112345678"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping" />
      <span className="relative grid place-items-center size-14 rounded-full bg-emerald-500 text-white shadow-[0_20px_50px_-10px_rgba(16,185,129,0.6)] group-hover:scale-105 transition-transform">
        <MessageCircle className="size-6" />
      </span>
    </a>
  );
}
