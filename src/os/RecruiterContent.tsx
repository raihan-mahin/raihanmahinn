import { useEffect, useRef, useState } from "react";
import { profile, recruiter, experience, education, skills } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { copyEmail } from "@/lib/resume";
import { Portrait } from "./Portrait";
import { BrandStrip } from "./BrandLogo";
import { useOS } from "./store";
function QuickMetrics() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(()=>{
    if (!root.current || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {setProgress(1);return;}
    let raf=0;let started:number|undefined;
    const tick=(now:number)=>{started??=now;const t=Math.min((now-started)/1400,1);setProgress(1-Math.pow(1-t,3));if(t<1)raf=requestAnimationFrame(tick);};
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();raf=requestAnimationFrame(tick);}}, {threshold:.3});
    observer.observe(root.current);return()=>{observer.disconnect();cancelAnimationFrame(raf);};
  },[]);
  const display=(value:string)=>{const parts=value.match(/^(\d+)(.*)$/);return parts?Math.round(Number(parts[1])*progress)+parts[2]:value;};
  return <div ref={root} aria-label="Career fast facts" className="relative isolate mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-4 text-white">
    <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-indigo-300/25 blur-[38px]"/>
    <div className="relative grid grid-cols-2 gap-2.5">{recruiter.stats.map((s,i)=><div key={s.label} className="rounded-2xl border border-white/20 p-3 shadow-sm backdrop-blur-sm" style={{backgroundColor:["#ffffff22","#80caff24","#c0edb51e","#ffc78223"][i%4]}}><p className="text-[29px] font-bold leading-tight tracking-tight tabular-nums"><span className="sr-only">{s.value}</span><span aria-hidden>{display(s.value)}</span></p><p className="mt-1 text-xs font-medium text-white/85">{s.label}</p>{"note" in s && <p className="mt-2 text-[11px] leading-relaxed text-white/70">{s.note}</p>}</div>)}</div>
  </div>;
}

function QuickSummary() {
  const root = useRef<HTMLDivElement>(null);
  const phrases = /(brand acquisition|launch campaign materials from scratch|10\+ brands|Marketing degree at NSU)/gi;
  useEffect(() => {
    const summary = root.current;
    if (!summary) return;
    const marks = Array.from(summary.querySelectorAll<HTMLElement>("[data-quick-mark]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scrollHost: HTMLElement | null = summary.parentElement;
    while (scrollHost && !/(auto|scroll)/.test(getComputedStyle(scrollHost).overflowY)) scrollHost = scrollHost.parentElement;
    const host: HTMLElement | Document = scrollHost ?? document;
    let initialScroll = scrollHost?.scrollTop ?? window.scrollY;
    let started = false;
    let timer: number | undefined;
    let observer: IntersectionObserver | undefined;
    const queued = new Set<HTMLElement>();
    const pump = () => {
      if (timer !== undefined || !queued.size) return;
      const next = marks.find(mark=>queued.has(mark));
      if (!next) return;
      queued.delete(next);
      next.setAttribute("data-revealed","true");
      if (reduced) { pump(); return; }
      timer = window.setTimeout(()=>{timer=undefined;pump();},1120);
    };
    const enqueue = (mark: HTMLElement) => {
      if (mark.getAttribute("data-revealed") !== "true") queued.add(mark);
    };
    const begin = () => {
      if (started) return;
      started = true;
      if (typeof IntersectionObserver === "undefined") { marks.forEach(enqueue);pump();return; }
      observer = new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting && entry.intersectionRatio>=.12){enqueue(entry.target as HTMLElement);observer?.unobserve(entry.target);}});
        pump();
      },{threshold:[.12,.4]});
      marks.forEach(mark=>observer?.observe(mark));
    };
    const onScroll = () => { if (Math.abs((scrollHost?.scrollTop ?? window.scrollY)-initialScroll)>4) begin(); };
    const onKey = (event: Event) => { if(["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes((event as KeyboardEvent).key)) begin(); };
    host.addEventListener("touchstart",begin,{passive:true});
    host.addEventListener("pointerdown",begin,{passive:true});
    host.addEventListener("wheel",begin,{passive:true});
    host.addEventListener("scroll",onScroll,{passive:true});
    host.addEventListener("keydown",onKey);
    return ()=>{observer?.disconnect();if(timer!==undefined)window.clearTimeout(timer);host.removeEventListener("touchstart",begin);host.removeEventListener("pointerdown",begin);host.removeEventListener("wheel",begin);host.removeEventListener("scroll",onScroll);host.removeEventListener("keydown",onKey);};
  },[]);
  return <div ref={root} className="mt-6 space-y-4 text-[16px] leading-relaxed text-muted-foreground">{recruiter.summary.split("\n\n").map((paragraph,i)=><p key={i}>{paragraph.split(phrases).map((part,j)=>j%2 ? <mark key={j} data-quick-mark data-revealed="false" className="quick-highlight">{part}</mark> : part)}</p>)}</div>;
}

export function RecruiterContent() {
  const os = useOS(); const [copied, setCopied] = useState(false); const [error, setError] = useState("");
  const page = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const targets = page.current?.querySelectorAll("[data-qv-reveal]"); if(!targets)return;
    if(typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches){targets.forEach(el=>el.setAttribute("data-revealed","true"));return;}
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.setAttribute("data-revealed","true");observer.unobserve(entry.target);}});},{threshold:.12});targets.forEach(el=>observer.observe(el));return()=>observer.disconnect();
  },[]);
  return <div ref={page} className="recruiter-content mx-auto max-w-2xl px-5 pb-14 pt-5">
    <style>{`.quick-highlight{color:inherit;background:linear-gradient(transparent 25%,#e8c44b 25%,#e8c44b 95%,transparent 95%);background-size:0% 100%;background-repeat:no-repeat;transition:background-size 1s cubic-bezier(.25,.65,.25,1),color .3s .65s ease;font-weight:inherit;box-decoration-break:clone;-webkit-box-decoration-break:clone}.quick-highlight[data-revealed=true]{background-size:100% 100%;color:#17212b}.quick-section[data-revealed=false]{opacity:.25;transform:translateY(16px)}.quick-section{transition:opacity .55s ease,transform .55s cubic-bezier(.16,1,.3,1)}@media(prefers-reduced-motion:reduce){.quick-highlight{transition:none}.quick-highlight[data-revealed=true]{background-size:100% 100%;color:#17212b}.quick-section[data-revealed=false]{opacity:1;transform:none}.quick-section{transition:none}}`}</style>
    <header className="text-center"><Portrait className="mx-auto size-[100px]" /><p className="mt-5 text-[10px] font-bold tracking-widest text-primary">RECRUITER QUICK VIEW · 30 SECONDS</p><h2 className="mt-2 text-[32px] font-bold">{profile.shortName}</h2><p className="mx-auto mt-1 max-w-sm text-[14px] leading-relaxed text-muted-foreground">{recruiter.subtitle}</p><p className="mt-2 text-xs text-muted-foreground">{profile.location}</p></header>
    <div className="mt-5 grid grid-cols-2 gap-2"><Button className="h-11" onClick={() => os.open("preview")}>View resume</Button><Button variant="secondary" asChild className="h-11"><a href={`mailto:${profile.email}`}>Email me</a></Button><Button variant="secondary" asChild className="h-11"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></Button><Button variant="secondary" className="h-11" onClick={async () => { const ok = await copyEmail(); setCopied(ok); if (!ok) setError(profile.email); }}>{copied ? "Email copied" : "Copy email"}</Button></div>
    {error && <p role="status" className="mt-2 text-sm">{error}</p>}<QuickSummary/>
    <QuickMetrics/>
    <section data-qv-reveal data-revealed="false" className="quick-section mt-7"><h3 className="section-label">Relevant roles</h3><div className="flex flex-wrap gap-2">{recruiter.roles.map(s => <span key={s} className="rounded-full bg-secondary px-3 py-1.5 text-xs">{s}</span>)}</div></section>
    <section data-qv-reveal data-revealed="false" className="quick-section mt-7"><h3 className="section-label">Highlights</h3><ul className="list-disc space-y-3 pl-4 text-sm leading-relaxed">{recruiter.highlights.map(h => <li key={h}>{h}</li>)}</ul></section>
    <section data-qv-reveal data-revealed="false" className="quick-section mt-7"><h3 className="section-label">At a glance</h3>{[["Location", profile.location], ["Current", `${experience[0]?.role} — ${experience[0]?.org}`], ["Recent experience", "BizLearner · supporting Pureit"], ["Education", `${education[0]?.degree} · Expected Dec 2026`]].map(([k,v]) => <div key={k} className="flex gap-5 border-b border-border py-3 text-[13px]"><span className="w-24 shrink-0 text-muted-foreground">{k}</span><span>{v}</span></div>)}</section>
    <section data-qv-reveal data-revealed="false" className="quick-section mt-7"><h3 className="section-label">Core skills</h3><div className="flex flex-wrap gap-2">{Object.values(skills).flat().map(s => <span key={s} className="rounded-full bg-secondary px-3 py-1.5 text-xs">{s}</span>)}</div></section>
    <section data-qv-reveal data-revealed="false" className="quick-section mt-7"><h3 className="section-label">Professional work</h3><BrandStrip className="mb-4" label="Pureit transition from Unilever · through BizLearner" names={["Unilever", "Pureit", "A. O. Smith"]} />{experience.filter(e => e.clients && e.id !== "bizlearner").map(e => <BrandStrip key={e.id} className="mb-4" label={`${e.org} · Agency accounts`} names={e.clients ?? []} />)}</section>
    <section data-qv-reveal data-revealed="false" className="quick-section mt-7"><h3 className="section-label">Explore more</h3>{[["Projects","photos"],["Experience","finder"],["Skills & Notes","notes"],["Ask me a question","messages"]].map(([label,id]) => <Button key={id} variant="ghost" className="flex h-11 w-full justify-between border-b border-border px-0" onClick={() => os.open(id as "photos" | "finder" | "notes" | "messages", id === "notes" ? "skills" : undefined)}>{label}<span>→</span></Button>)}</section>
  </div>;
}
