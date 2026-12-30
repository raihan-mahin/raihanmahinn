export { IOSNotes } from "./IOSNotes";
export { IOSFiles } from "./IOSFiles";
import { Button } from "@/components/ui/button";
import { legendLogo } from "@/data/personalAssets";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CampaignDestination, ProjectGallery, StoryText } from "../ProjectStory";
import { ProjectCover, coverFrame } from "../ProjectCover";
import { CollectionCover, collectionFrame } from "../CollectionCover";
import { RecruiterContent } from "../RecruiterContent";
import { BrandStrip } from "../BrandLogo";
import { useEffect, useMemo, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { ChevronLeft, ChevronRight, Search, Folder, Check, ExternalLink, Star, Layers, PanelsTopLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import wallpaper from "@/assets/wallpaper-indigo.jpg";
import { photoRoots, workRoots, workProjects, resolvePhotoCategory, rootIds, albumItems, albumCover, findAlbum, projectById, directCollectionProject, notes as seedNotes, projects, profile, experience, awards, agencyBrands, behanceWorks, type Note, type ProjectCategory, type Project, type PhotoRoot } from "@/data/portfolio";
import { useOS, type Wallpaper } from "../store";
import { Badge, MediaPlaceholder, hash } from "../ui";
import { Render } from "../apps/Notes";
import type { AppId } from "../apps-registry";
import { SystemSettings } from "../apps/SystemSettings";

/* ---------- iOS page scaffold: blurred nav bar, large title, edge-swipe back ---------- */
export function IOSPage({ title, backLabel, onBack, right, children, large = true, inset = true, photos = false }:
  { title: string; backLabel: string; onBack: () => void; right?: ReactNode; children: ReactNode; large?: boolean; inset?: boolean; photos?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const x0 = useRef<number | null>(null);
  const [dx, setDx] = useState(0);
  return (
    <div className={cn("absolute inset-0 flex flex-col bg-background", dx === 0 && "animate-ios-in")}
      style={{ transform: dx ? `translateX(${dx}px)` : undefined }}
      onTouchStart={(e) => { const t = e.touches[0]; x0.current = t && t.clientX < 28 ? t.clientX : null; }}
      onTouchMove={(e) => { if (x0.current !== null) setDx(Math.max(0, (e.touches[0]?.clientX ?? 0) - x0.current)); }}
      onTouchEnd={() => { if (dx > 90) onBack(); setDx(0); x0.current = null; }}>
      <div className={cn("pt-safe sticky top-0 z-10 transition-colors", scrolled || !large ? "glass-strong border-x-0 border-t-0" : "border-b border-transparent", photos && "photos-header")}>
        <div className="h-11" aria-hidden />
        <div className="relative flex h-11 items-center px-1">
          <button onClick={onBack} className="flex min-h-11 items-center pr-3 text-[17px] text-primary"><ChevronLeft size={28} strokeWidth={2.4} /><span className="-ml-0.5 max-w-28 truncate">{backLabel}</span></button>
          {photos && large ? <div aria-hidden className={cn("pointer-events-none absolute inset-x-24 truncate text-center text-[17px] font-semibold", !scrolled && "opacity-0")}>{title === "Awards & Achievements" ? "Awards" : title}</div> : <h1 className={cn("pointer-events-none absolute inset-x-24 truncate text-center text-[17px] font-semibold transition-opacity", large && !scrolled ? "opacity-0" : "opacity-100")}>{title}</h1>}
          <div className="ml-auto flex items-center pr-3">{right}</div>
        </div>
      </div>
      <div className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", photos && "photos-scroll")} tabIndex={photos ? 0 : undefined} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 30)}>
        {large && (photos ? <h1 className="px-4 pb-2 pt-1 text-[34px] font-bold leading-tight">{title}</h1> : <h2 className="px-4 pb-2 pt-1 text-[34px] font-bold leading-tight tracking-tight">{title}</h2>)}
        <div className={cn(inset && "pb-10")}>{children}</div>
      </div>
    </div>
  );
}

export function Group({ header, footer, children }: { header?: string; footer?: string; children: ReactNode }) {
  return (
    <section className="mx-4 mb-6">
      {header && <h3 className="px-4 pb-1.5 text-[13px] uppercase text-muted-foreground">{header}</h3>}
      <div className="divide-y divide-border overflow-hidden rounded-xl bg-card">{children}</div>
      {footer && <p className="px-4 pt-1.5 text-[13px] text-muted-foreground">{footer}</p>}
    </section>
  );
}

export function Row({ icon, title, sub, value, onClick, chevron = true, right, href }:
  { icon?: ReactNode; title: string; sub?: string; value?: string; onClick?: () => void; chevron?: boolean; right?: ReactNode; href?: string }) {
  const inner = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="min-w-0 flex-1"><span className="block truncate text-[17px]">{title}</span>{sub && <span className="block truncate text-[13px] text-muted-foreground">{sub}</span>}</span>
      {value && <span className="shrink-0 text-[17px] text-muted-foreground">{value}</span>}
      {right}
      {chevron && <ChevronRight size={18} className="shrink-0 text-muted-foreground/60" />}
    </>
  );
  const cls = "flex min-h-11 w-full items-center gap-3 px-4 py-2.5 text-left active:bg-muted";
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>;
  return <button onClick={onClick} className={cls}>{inner}</button>;
}

function SearchField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="mx-4 mb-4 flex h-9 items-center gap-1.5 rounded-[10px] bg-muted px-2.5 text-muted-foreground">
      <Search size={16} /><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="w-full bg-transparent text-[17px] text-foreground outline-none placeholder:text-muted-foreground" />
    </label>
  );
}

/* ---------- Photos / Awards / Brands ---------- */
function CampaignHero({ p }: { p: Project }) {
  const from = p.gradient?.from ?? "#334c86";
  const to = p.gradient?.to ?? "#14213d";
  return <section className="mh-campaign relative isolate mb-5 overflow-hidden rounded-3xl p-5 text-white shadow-lg" style={{backgroundImage: "linear-gradient(145deg," + from + "," + to + ")"}}>
    <style>{`@keyframes mh-campaign-rise { from { opacity:0; transform:translateY(16px) scale(.98); } to { opacity:1; transform:translateY(0) scale(1); } } @keyframes mh-campaign-float { 0%,100% { transform:translate(-8%, -5%) scale(1); } 50% { transform:translate(12%,8%) scale(1.25); } } .mh-campaign { animation:mh-campaign-rise .65s cubic-bezier(.2,.7,.2,1) both; } .mh-campaign-orb { animation:mh-campaign-float 7s ease-in-out infinite; } .mh-campaign-copy { animation:mh-campaign-rise .65s .14s both; } @media(prefers-reduced-motion:reduce){ .mh-campaign,.mh-campaign-orb,.mh-campaign-copy{ animation:none; } }`}</style>
    <div aria-hidden className="mh-campaign-orb pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/25 blur-[55px]"/>
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"/>
    <div className="mh-campaign-copy relative pt-5">
      {p.badge && <span className="inline-flex rounded-full border border-white/30 bg-black/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">{p.badge}</span>}
      <h2 className="mt-4 text-[32px] font-bold leading-[1.04] tracking-tight drop-shadow-sm">{p.title}</h2>
      <p className="mt-3 text-sm font-medium text-white/90">{p.subtitle}</p>
      {p.role && <div className="mt-5 border-t border-white/25 pt-3"><span className="text-xs font-semibold uppercase tracking-wider text-white/70">My role</span><p className="mt-1 text-sm font-medium">{p.role}</p></div>}
    </div>
  </section>;
}

function ProjectDetail({ p, back, onBack }: { p: Project; back: string; onBack: () => void }) {
  if (p.campaigns) return <IOSPage title={p.title} backLabel={back} onBack={onBack} large={false} photos><div className="px-4 pb-12 pt-2"><CampaignHero p={p}/><CampaignDestination project={p}/></div></IOSPage>;
  return (
    <IOSPage title="" backLabel={back} onBack={onBack} large={false} photos>
      <div className="px-4 pb-12 pt-2">
        <CampaignHero p={p}/>
        {p.id === "legend" && <div className="relative mb-5 aspect-[3/1] overflow-hidden rounded-xl bg-white"><img src={legendLogo} alt="Legend International School logo" className="absolute left-0 top-1/2 w-full -translate-y-1/2"/></div>}
        {p.id !== "pureit-transition" && p.images.length > 0 && <div className="mb-5"><ProjectGallery project={p}/></div>}
        <StoryText project={p}/>
      </div>
    </IOSPage>
  );
}


export const experienceEvents: Project[] = [
  {
    "id": "event-bizsphere-judge",
    "title": "BizSphere 1.0",
    "subtitle": "FBA Business Society · 5 October 2026",
    "role": "Judging panel member",
    "badge": "Judge",
    "summary": "Invited to the BizSphere 1.0 judging panel by FBA Business Society. The announcement highlighted my marketing experience at Unilever Bangladesh and national business competition podiums, bringing a strategy and marketing perspective to the panel.",
    "images": [
      "/media/awards/839843139_122121519825465974_1602101356641520686_n.jpg"
    ],
    "artwork": true,
    "captions": [
      "Original BizSphere 1.0 judging panel announcement by FBA Business Society."
    ],
    "link": "https://www.facebook.com/share/1Banzwx9Wu/?mibextid=wwXIfr",
    "linkLabel": "View original announcement"
  },
  {
    "id": "event-winning-team-formula",
    "title": "The Winning Team Formula",
    "subtitle": "Beyond The Metrics · 29 December 2026",
    "role": "Guest speaker · Team Arctic Wolves",
    "badge": "Live session",
    "summary": "Joined Team Arctic Wolves, champions of BizMetrics at Beyond The Metrics Season 3, for an experience-sharing session on building a winning team. The 29 December session was announced for Google Meet and Facebook Live by Beyond The Metrics, organized by the Department of BTM, Islamic University of Technology.",
    "images": [
      "/media/awards/928195512_1157591997166291_7325661839188925413_n.jpg"
    ],
    "artwork": true,
    "captions": [
      "The Winning Team Formula — Team Arctic Wolves, Beyond The Metrics."
    ],
    "link": "https://www.facebook.com/share/p/1FVKR2yq1F/?mibextid=wwXIfr",
    "linkLabel": "View original announcement"
  },
  {
    "id": "event-winning-abstract",
    "title": "The Winning Abstract Workshop",
    "subtitle": "EF Hult Prize at NSU · November 2026",
    "role": "Workshop contributor · Team Marketman",
    "badge": "Workshop",
    "summary": "Shared insights with prospective Hult Prize participants alongside Team Marketman, champions of the EF Hult Prize 2025–26 at North South University. The Winning Abstract Workshop covered translating a venture idea into a compelling abstract and lessons from the team's competition journey. The organizers announced that the workshop recording was distributed to participants on 29 November.",
    "images": [
      "/media/awards/935564353_1882310420565252_8279815406447315318_n.jpg"
    ],
    "artwork": true,
    "captions": [
      "Official Winning Abstract Workshop poster from Hult Prize at North South University and NSU MIBC."
    ],
    "link": "https://www.facebook.com/share/p/1CRtGy7AJ3/?mibextid=wwXIfr",
    "linkLabel": "View original announcement"
  }
];

function AwardOverview({ items, onOpen }: { items: Project[]; onOpen: (id: string) => void }) {
  const groups = [
    { label: "Champions", count: items.filter(p => /^champion/i.test(p.badge ?? "")).length, tone: "text-amber-300" },
    { label: "1st runner-up", count: items.filter(p => /^(1st|first) runner/i.test(p.badge ?? "")).length, tone: "text-slate-200" },
    { label: "2nd runner-up", count: items.filter(p => /^(2nd|second) runner/i.test(p.badge ?? "")).length, tone: "text-orange-300" },
    { label: "Finalist", count: items.filter(p => /finalist/i.test(p.badge ?? "")).length, tone: "text-indigo-300" },
  ];
  const [progress, setProgress] = useState(0);
  const awardSection = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
    let first: number | undefined, frame = 0;
    const tick = (now: number) => { first ??= now; const t = Math.min((now-first)/1400,1); setProgress(1-Math.pow(1-t,3)); if(t<1) frame=requestAnimationFrame(tick); };
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries=>{ if(entries.some(e=>e.isIntersecting)){observer?.disconnect();frame=requestAnimationFrame(tick);}}, {threshold:.18}) : null;
    if (observer && awardSection.current) observer.observe(awardSection.current); else frame=requestAnimationFrame(tick);
    return () => {observer?.disconnect();cancelAnimationFrame(frame);};
  }, []);
  const featured = items[0];
  return <section ref={awardSection} className="mb-6 space-y-4" aria-label="Awards overview">
    <style>{`
      @keyframes awards-rise {0%{opacity:0;transform:translateY(22px) scale(.96)}65%{opacity:1;transform:translateY(-3px) scale(1.015)}100%{opacity:1;transform:none}}
      @keyframes awards-shimmer {0%{transform:translateX(-80%) rotate(-18deg);opacity:0}20%{opacity:.55}100%{transform:translateX(150%) rotate(-18deg);opacity:0}}
      .award-overview-card{position:relative;isolation:isolate;overflow:hidden;animation:awards-rise .6s cubic-bezier(.2,.8,.2,1) both}.award-overview-card:before{content:"";position:absolute;inset:-30% 0;z-index:-1;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(129,140,248,.22),transparent);animation:awards-shimmer 1.5s .15s ease-out both}
      .award-metric{animation:awards-rise .7s cubic-bezier(.16,1,.3,1) both}.award-metric:nth-child(1){animation-delay:120ms}.award-metric:nth-child(2){animation-delay:240ms}.award-metric:nth-child(3){animation-delay:360ms}.award-metric:nth-child(4){animation-delay:480ms}
      .award-feature{animation:awards-rise .75s .48s cubic-bezier(.16,1,.3,1) both}
      @media(prefers-reduced-motion:reduce){.award-overview-card,.award-overview-card:before,.award-metric,.award-feature{animation:none}}
    `}</style>
    <div className="award-overview-card rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-4 text-white">
      <div className="flex items-center justify-between gap-2"><span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-200">National competitions</span></div>
      <div className="mt-2 flex items-baseline gap-2"><strong className="text-4xl font-bold tabular-nums"><span className="sr-only">{groups.slice(0,3).reduce((sum,g)=>sum+g.count,0)}</span><span aria-hidden="true">{Math.round(groups.slice(0,3).reduce((sum,g)=>sum+g.count,0)*progress)}</span></strong><span className="text-sm font-medium text-slate-300">national podiums</span></div>
      <div className="mt-3 grid grid-cols-2 gap-2">{groups.map(g => <div key={g.label} className="award-metric rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"><div className={cn("text-2xl font-bold leading-none tabular-nums",g.tone)}><span className="sr-only">{g.count}</span><span aria-hidden="true">{Math.round(g.count*progress)}</span></div><p className="mt-1 text-xs text-slate-300">{g.label}</p></div>)}</div>
      <div className="mt-4 border-t border-white/10 pt-3"><h4 className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">Experience sharing</h4><div className="mt-2 grid grid-cols-2 gap-2">{[{label:"Workshops & sessions",count:2,tone:"text-teal-300"},{label:"Judging panel",count:1,tone:"text-sky-300"}].map(g=><div key={g.label} className="award-metric rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"><div className={cn("text-2xl font-bold leading-none tabular-nums",g.tone)}><span className="sr-only">{g.count}</span><span aria-hidden="true">{Math.round(g.count*progress)}</span></div><p className="mt-1 text-xs text-slate-300">{g.label}</p></div>)}</div></div>
    </div>
    {featured && <button type="button" className="award-feature block w-full overflow-hidden rounded-2xl border border-border bg-card text-left transition-transform active:scale-[.98]" onClick={()=>onOpen(featured.id)} aria-label={"View photos from " + featured.title}><div className="h-[37dvh] min-h-[200px] max-h-[320px] overflow-hidden bg-secondary"><ProjectCover project={featured}/></div><div className="flex items-center justify-between gap-2 px-3 py-3"><div><p className="text-sm font-semibold">{featured.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{featured.badge}</p></div><ChevronRight size={18}/></div></button>}
    <h3 className="text-lg font-bold">Competition gallery</h3>
  </section>;
}

type CreativeImage = { src: string; title: string; fallback?: string; link?: string };
export function CreativeGallery({ ids, desktop = false }: { ids: string[]; desktop?: boolean }) {
  const [selected, setSelected] = useState<CreativeImage | null>(null);
  const victory: CreativeImage[] = [
    { title: "Lifebuoy · Victory Day", src: "/media/xyz-agency/lifebuoy-victory-day.webp" },
    { title: "Surf Excel · Victory Day", src: "/media/xyz-agency/surf-excel-victory-day.webp" },
    { title: "Dove · Victory Day", src: "/media/xyz-agency/dove-victory-day.webp" },
  ];
  const projects = albumItems(ids);
  const otherImages = projects.flatMap(p => p.images.map((src, i) => ({ src, title: p.captions?.[i] ?? p.title, fallback: p.artworkFallback, link: p.link })));
  const seen = new Set<string>();
  const images = [...victory, ...otherImages].filter(image => { if (seen.has(image.src)) return false; seen.add(image.src); return true; });
  const fallback = (e: SyntheticEvent<HTMLImageElement>, image: CreativeImage) => {
    if (image.fallback && !e.currentTarget.src.endsWith(image.fallback)) e.currentTarget.src = image.fallback;
  };
  return <section aria-label="Campaigns and creative artwork" className="pb-4">
    <div className={desktop ? "grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] items-start gap-4" : "grid grid-cols-2 items-start gap-x-2.5 gap-y-3"}>
      {images.map(image => <button key={image.src} type="button" aria-label={"View " + image.title} className="block min-w-0 overflow-hidden rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary active:opacity-80" onClick={() => setSelected(image)}>
        <img src={image.src} alt={image.title} loading={victory.some(v => v.src === image.src) ? "eager" : "lazy"} decoding="async" onError={e => fallback(e, image)} className="block h-auto w-full object-contain"/>
      </button>)}
    </div>
    {projects.filter(p => !p.images.length && p.link).map(p => <a key={p.id} className="mt-4 flex items-center justify-between gap-2 text-sm text-primary" href={p.link} target="_blank" rel="noreferrer">{p.title} <ExternalLink size={15}/></a>)}
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="native-dark z-[9500] flex max-h-[92dvh] w-[calc(100vw-20px)] max-w-4xl flex-col gap-0 overflow-hidden p-0">
        {selected && <><header className="shrink-0 border-b border-border py-3 pl-4 pr-10"><DialogTitle className="text-sm">{selected.title}</DialogTitle><DialogDescription className="sr-only">Full, uncropped campaign artwork.</DialogDescription></header>
          <div className="min-h-0 overflow-y-auto overscroll-contain"><img src={selected.src} alt={selected.title} onError={e => fallback(e, selected)} className="block h-auto w-full object-contain"/>{selected.link && <a className="block p-4 text-center text-sm text-primary" href={selected.link} target="_blank" rel="noreferrer">View on Behance</a>}</div></>}
      </DialogContent>
    </Dialog>
  </section>;
}

export function IOSPhotos({ onHome, initial, initialAlbum, initialPid }: { onHome: () => void; initial?: ProjectCategory | undefined; initialAlbum?: string | undefined; initialPid?: string | undefined; title?: string }) {
  const found = initialAlbum ? findAlbum(initialAlbum) : undefined;
  const [root, setRoot] = useState<ProjectCategory | null>(found?.root ?? initial ?? null);
  const [album, setAlbum] = useState<string | null>(found?.album.id ?? null);
  const [pid, setPid] = useState<string | null>(initialPid ?? (!initialAlbum && initial ? directCollectionProject[initial] ?? null : null));
  const [tab, setTab] = useState<"Library" | "Collections">("Collections");
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const r = photoRoots.find(x => x.id === root);
  const a = r?.albums?.find(x => x.id === album);
  const p = pid ? projectById(pid) ?? experienceEvents.find(event => event.id === pid) : undefined;
  const back = () => { if (searching) { setSearching(false); setQ(""); } else if (pid) { setPid(null); if (root && directCollectionProject[root] === pid) setRoot(null); } else if (album) setAlbum(null); else if (root) setRoot(null); else onHome(); };
  const itemGrid = (items: Project[], countPhotos = false) => <div className="grid grid-cols-2 items-start gap-x-3 gap-y-6">{items.map(x => <Button key={x.id} variant="ghost" className="photos-item h-auto min-w-0 flex-col items-stretch justify-start gap-0 whitespace-normal p-0 text-left" onClick={() => setPid(x.id)}><div className={`${coverFrame(x)} overflow-hidden rounded-[12px]`}><ProjectCover project={x}/></div><p className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug">{x.title.replace(/ — .*$/, "")}</p>{!x.id.startsWith("bh-") && <p className="mt-1 text-[13px] text-muted-foreground">{countPhotos ? x.images.length ? `${x.images.length} ${x.images.length === 1 ? "photo" : "photos"} · ${x.badge}` : x.badge : x.subtitle}</p>}</Button>)}</div>;
  const collections = (entries: { id: string; title: string; ids: string[]; cover?: string | undefined; coverStyle?: PhotoRoot["coverStyle"]; gradient?: PhotoRoot["gradient"] }[], open: (id: string) => void) => <div className="grid grid-cols-2 gap-x-3 gap-y-7">{entries.map(x => {
    return <Button key={x.id} variant="ghost" className="photos-item h-auto min-w-0 flex-col items-stretch justify-start gap-0 whitespace-normal p-0 text-left" onClick={() => open(x.id)}><div className={`${collectionFrame(x)} overflow-hidden rounded-[12px]`}><CollectionCover collection={x}/></div><p className="mt-2 text-[15px] font-semibold leading-snug">{x.title}</p><p className="mt-1 text-[13px] text-muted-foreground">{x.ids.length} {x.ids.length === 1 ? "item" : "items"}</p></Button>;
  })}</div>;
  const awardItems = [...albumItems(awards.map(x => `award-${x.id}`))].sort((a,b) => Number(/admaker bangladesh/i.test(b.title)) - Number(/admaker bangladesh/i.test(a.title)));
  const source = root === "Awards & Achievements" ? [...awardItems, ...experienceEvents] : workProjects;
  const results = source.filter(x => `${x.title} ${x.subtitle} ${x.summary ?? ""}`.toLowerCase().includes(q.toLowerCase()));
  return <div className="native-dark photos-native absolute inset-0">
    {p ? <ProjectDetail p={p} back={root && directCollectionProject[root] === p.id ? "Collections" : a?.title ?? r?.id ?? tab} onBack={back}/> : <IOSPage title={searching ? "Search" : a?.title ?? r?.id ?? tab} backLabel={root ? "Collections" : "Home"} onBack={back} photos>
      <div className="px-4 pb-36">
        {searching ? <><label className="mb-5 flex h-11 items-center gap-2 rounded-lg bg-secondary px-3"><Search size={18}/><input autoFocus aria-label="Search Photos" placeholder={root === "Awards & Achievements" ? "Search awards" : "Search work"} value={q} onChange={e => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent outline-none" /></label>{itemGrid(results, root === "Awards & Achievements")}{!results.length && <p className="py-10 text-center text-muted-foreground">No results</p>}</> : root === "Awards & Achievements" ? <><AwardOverview items={awardItems} onOpen={setPid}/>{itemGrid(awardItems.slice(1), true)}<section aria-label="Workshops, Judging & Mentorship" className="mt-10 border-t border-border pt-6"><h3 className="mb-2 text-[22px] font-bold leading-tight">Workshops, Judging &amp; Mentorship</h3><p className="mb-5 text-sm text-muted-foreground">Sharing practical competition and marketing experience.</p>{itemGrid(experienceEvents, true)}</section></> : r?.id === "Campaigns & Creative" ? <CreativeGallery ids={rootIds(r)}/> : r ? r.albums && !a ? collections(r.albums, setAlbum) : itemGrid(albumItems(a?.ids ?? rootIds(r))) : tab === "Library" ? itemGrid(workProjects) : <>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[20px] font-semibold">Projects</h2><Button variant="ghost" className="h-11 px-0 text-primary" onClick={() => { setTab("Library"); setRoot(null); setAlbum(null); }}>See All <ChevronRight size={18}/></Button></div>
          {collections(workRoots.map(x => ({ id: x.id, title: x.id === "Brand Strategy & Transition" ? "Unilever Bangladesh" : x.id, ids: rootIds(x), cover: x.cover, coverStyle: x.coverStyle, gradient: x.gradient })), id => { const c = resolvePhotoCategory(id); setRoot(c); setAlbum(null); setPid(directCollectionProject[c] ?? null); })}
          <button type="button" className="mb-5 mt-10 flex w-full items-center justify-between gap-2 text-left text-[25px] font-bold leading-tight" onClick={() => {setRoot("Awards & Achievements");setAlbum(null);setPid(null);}}>Awards &amp; Achievements <ChevronRight size={22} className="shrink-0 text-primary"/></button>
          {itemGrid(awardItems, true)}
        </>}
      </div>
    </IOSPage>}
    {!p && <div className="photos-bottom-bar absolute inset-x-0 z-20 flex items-center justify-between gap-4 px-4"><div role="tablist" aria-label="Photos views" className="photos-toolbar flex rounded-full p-1">{(["Library", "Collections"] as const).map(t => <Button key={t} role="tab" aria-selected={tab === t} variant="ghost" className="photos-tab h-[52px] flex-col gap-0.5 rounded-full px-5 text-[12px]" onClick={() => { setTab(t); setRoot(null); setAlbum(null); setSearching(false); setQ(""); }}>{t === "Library" ? <Layers/> : <PanelsTopLeft/>}{t}</Button>)}</div><Button variant="secondary" className="photos-toolbar size-[52px] shrink-0 rounded-full" aria-label="Search Photos" onClick={() => setSearching(v => !v)}><Search/></Button></div>}
  </div>;
}

/* ---------- Settings ---------- */
export function IOSSettings({ onHome }: { onHome: () => void }) {
  return <SystemSettings mobile onHome={onHome}/>;
}

export function IOSRecruiter({ onHome }: { onHome: () => void }) { return <div className="native-dark absolute inset-0"><IOSPage title="For Recruiters" backLabel="Home" onBack={onHome} large={false} inset={false}><RecruiterContent /></IOSPage></div>; }
