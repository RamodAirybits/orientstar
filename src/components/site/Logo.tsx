import logoImg from "@/assets/Orient Star International.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img 
        src={logoImg} 
        alt="Orient Star International" 
        className="h-8 md:h-9 w-auto object-contain"
      />
      <div className="leading-[1.15]" style={{ fontFamily: "'Oswald', sans-serif" }}>
        <div className="font-semibold text-[14px] tracking-wide uppercase whitespace-nowrap">
          ORIENT STAR
        </div>
        <div className="font-medium text-[11px] tracking-[0.2em] text-brand uppercase whitespace-nowrap">
          GROUP
        </div>
      </div>
    </div>
  );
}
