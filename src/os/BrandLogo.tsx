import { useEffect, useRef, useState } from "react";
import { brandLogos } from "@/data/brandLogos";
import { cn } from "@/lib/utils";

/** Small logo chip with readable label; falls back to text-only if the image is missing or fails. */
export function BrandLogo({ name, className, logoOnly = true }: { name: string; className?: string; logoOnly?: boolean }) {
  const logo = brandLogos[name];
  const [failed, setFailed] = useState(false);
  return (
    <span title={name} className={cn("inline-flex h-9 items-center gap-1.5 rounded-lg bg-logo-surface px-3 text-xs font-semibold text-logo-ink ring-1 ring-border", className)}>
      {logo && !failed && (
        <span className="grid h-6 place-items-center rounded bg-logo-surface px-1">
          <img src={logo.src} alt={`${name} logo`} loading="lazy" onError={() => setFailed(true)}
            className={cn("h-6 object-contain", logo.wide ? "w-14" : "max-w-12")} />
        </span>
      )}
      <span className={logoOnly && logo && !failed ? "sr-only" : undefined}>{name}</span>
    </span>
  );
}

export function BrandStrip({ label, names, className }: { label?: string; names: string[]; className?: string }) {
  const isClient = label === "Client accounts";
  const row = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (!isClient || !row.current || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setRevealed(true); return; }
    const observer = new IntersectionObserver(entries => { if(entries.some(e=>e.isIntersecting)) { setRevealed(true); observer.disconnect(); } }, { threshold: .25 });
    observer.observe(row.current); return () => observer.disconnect();
  }, [isClient]);
  return (
    <div ref={row} className={className} data-client-logos={isClient ? String(revealed) : undefined}>
      <style>{`[data-client-logos=false] .client-logo-enter{opacity:0;transform:translateY(12px) scale(.92)}[data-client-logos=true] .client-logo-enter{opacity:1;transform:none;transition:opacity .45s ease,transform .45s cubic-bezier(.16,1,.3,1)}@media(prefers-reduced-motion:reduce){[data-client-logos=false] .client-logo-enter{opacity:1;transform:none}[data-client-logos=true] .client-logo-enter{transition:none}}`}</style>
      {label && <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>}
      <div className="mt-1.5 flex flex-wrap gap-1.5">{names.map((n,i) => isClient ? <span className="client-logo-enter" style={{transitionDelay: (i*115)+"ms"}} key={n}><BrandLogo name={n}/></span> : <BrandLogo key={n} name={n} />)}</div>
    </div>
  );
}
