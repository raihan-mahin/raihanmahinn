import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { type Project } from "@/data/portfolio";
import { BrandStrip } from "./BrandLogo";
import { ProjectCover } from "./ProjectCover";
import { CampaignMedia } from "./CampaignMedia";

/** Photos destination for a project with campaign media: tabs + shelf, no hero or heading. */
export function CampaignDestination({ project }: { project: Project }) {
  return <CampaignMedia brands={project.campaigns ?? []} extraBrands={project.brandRow?.names ?? []} intro="We launched XYZ Agency to create AI-generated reels for Lux, Lifebuoy and Dove."/>;
}

function FastFacts({ project }: { project: Project }) {
  const section = useRef<HTMLElement>(null);
  const animate = Boolean(project.metrics?.length);
  const [progress, setProgress] = useState(animate ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    const el = section.current;
    if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(entries => {
      if (started || !entries.some(entry => entry.isIntersecting)) return;
      started = true;
      observer.disconnect();
      let start: number | undefined;
      const tick = (now: number) => {
        start ??= now;
        const t = Math.min((now - start) / 1400, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [animate]);
  const displayValue = (value: string) => {
    const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!animate || !match || progress >= 1 || /\d/.test(match[3])) return value;
    const decimals = match[2].split(".")[1]?.length ?? 0;
    return match[1] + (Number(match[2]) * progress).toFixed(decimals) + match[3];
  };
  return <section ref={section} aria-label="Fast Facts"><h3 className="text-sm font-semibold">Fast Facts</h3><dl className="mt-3 grid grid-cols-2 gap-3">{project.metrics?.map(m => <div key={m.label} className="border-b border-border pb-3"><dt className={cn("text-2xl font-bold", animate && "tabular-nums")}>{animate ? <><span className="sr-only">{m.value}</span><span aria-hidden="true">{displayValue(m.value)}</span></> : m.value}</dt><dd className="text-xs text-muted-foreground">{m.label}</dd></div>)}</dl></section>;
}

export function StoryText({ project }: { project: Project }) {
  return <div className="space-y-4">
    {project.metrics && <FastFacts key={project.id} project={project}/> }
    {project.summary && <section>{project.badge && <h3 className="mb-2 font-semibold">The case</h3>}{project.summary.split("\n\n").map((paragraph, index) => <p key={index} className="text-[15px] leading-relaxed [&+p]:mt-4">{paragraph}</p>)}</section>}
    {project.brandRow && <BrandStrip label={project.brandRow.label} names={project.brandRow.names}/>}
    {project.link && <Button asChild><a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel ?? "View on Behance"}</a></Button>}
  </div>;
}

export function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState<number | null>(null);
  const [start, setStart] = useState<number | null>(null);
  const images = project.images;
  const captions = project.captions;
  const count = images.length;
  const step = (delta: number) => setIndex(i => i === null ? null : (i + delta + count) % count);
  return <>
    {count ? <Button variant="ghost" className="block aspect-video h-auto w-full overflow-hidden rounded-lg bg-secondary p-0" aria-label={`Open photo 1 of ${project.title}`} onClick={() => setIndex(0)}><ProjectCover project={project} contain/></Button> : <div className="aspect-video overflow-hidden rounded-lg bg-secondary"><ProjectCover project={project} contain/></div>}
    {project.gradient && count > 0 && (
      <Button variant="outline" className="mt-3" onClick={() => setIndex(0)}>View original photo</Button>
    )}
    {count > 1 && <div className="mt-3 grid grid-cols-3 gap-2">{project.images.slice(1).map((src, i) => <Button key={src} variant="ghost" className="aspect-square h-auto overflow-hidden rounded-lg p-0" aria-label={`Open photo ${i+2} of ${project.title}`} onClick={() => setIndex(i+1)}><img src={src} alt={project.captions?.[i+1] ?? `${project.title} photo ${i+2}`} className="h-full w-full object-cover" loading="lazy"/></Button>)}</div>}
    <Dialog open={index !== null} onOpenChange={open => { if (!open) setIndex(null); }}>
      <DialogContent className="photo-story native-dark z-[9500] flex max-h-[90dvh] w-[calc(100vw-24px)] max-w-4xl flex-col gap-0 overflow-hidden p-0" onKeyDown={e => { if(e.key === "ArrowRight") {e.preventDefault();step(1);} if(e.key === "ArrowLeft") {e.preventDefault();step(-1);} }}>
        <header className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2"><DialogTitle className="min-w-0 flex-1 text-sm">{project.title}</DialogTitle><Button variant="ghost" size="icon" aria-label="Close photo story" onClick={() => setIndex(null)}><X/></Button></header>
        <DialogDescription className="sr-only">{project.subtitle}. Photo and case story.</DialogDescription>
        <div className="min-h-0 overflow-y-auto overscroll-contain p-4" onTouchStart={e => setStart(e.touches[0]?.clientX ?? null)} onTouchEnd={e => { const x=e.changedTouches[0]?.clientX; if(start !== null && x !== undefined && Math.abs(x-start)>60) step(x<start?1:-1);setStart(null); }}>
          {index !== null && <figure><img src={images[index]} alt={captions?.[index] ?? `${project.title} photo ${index+1}`} onError={e => { const fb = project.artworkFallback; if (fb && !e.currentTarget.src.endsWith(fb)) e.currentTarget.src = fb; }} className={cn("max-h-[52dvh] object-contain", project.artwork ? "mx-auto h-auto w-auto max-w-full rounded-lg" : "w-full")}/><figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{captions?.[index] ?? [project.title, project.badge, `Photo ${index+1}`].filter(Boolean).join(" · ")}</figcaption></figure>}
          <div className="my-4 flex items-center justify-between"><Button variant="secondary" size="icon" aria-label="Previous photo" onClick={() => step(-1)} disabled={count<2}><ChevronLeft/></Button><span className="text-xs text-muted-foreground">{(index ?? 0)+1} / {count}</span><Button variant="secondary" size="icon" aria-label="Next photo" onClick={() => step(1)} disabled={count<2}><ChevronRight/></Button></div>
          <p className="mb-2 text-sm text-muted-foreground">{[project.subtitle, project.role, project.badge].filter(Boolean).join(" · ")}</p><StoryText project={project}/>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
