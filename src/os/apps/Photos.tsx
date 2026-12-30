import { useEffect, useState } from "react";
import { ChevronLeft, ExternalLink, Trophy, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { photoRoots, workRoots, workProjects, resolvePhotoCategory, rootIds, albumItems, findAlbum, projectById, directCollectionProject, type ProjectCategory, type Project } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { ProjectCover, coverFrame } from "../ProjectCover";
import { CampaignDestination, ProjectGallery, StoryText } from "../ProjectStory";
import { Badge, MediaPlaceholder, hash } from "../ui";
import { CreativeGallery, experienceEvents } from "../mobile/MobileApps";
import { legendLogo } from "@/data/personalAssets";
const collectionName = (id: ProjectCategory) => id === "Brand Strategy & Transition" ? "Unilever Bangladesh" : id;

const tone = (b?: string) => (b === "Champion" ? "gold" : "default") as "gold" | "default";

export function ProjectArticle({ p }: { p: Project }) {
  if (p.campaigns) return <div className="mx-auto max-w-3xl"><CampaignDestination project={p}/></div>;
  return (
    <article className="mx-auto max-w-3xl animate-fade-up">
      {p.id === "pureit-transition" ? null : p.id === "legend" ? <div className="relative mx-auto mb-4 aspect-[3/1] max-w-md overflow-hidden rounded-lg bg-white"><img src={legendLogo} alt="Legend International School logo" className="absolute left-0 top-1/2 w-full -translate-y-1/2"/></div> : <ProjectGallery project={p}/>}
      <div className="mt-4 flex flex-wrap items-center gap-2">{p.badge && <Badge tone={tone(p.badge)}>{p.badge}</Badge>}<span className="text-xs text-muted-foreground">{p.subtitle}</span></div>
      <h2 className="mt-2 text-2xl font-bold">{p.title}</h2>
      {p.role && <p className="mb-4 mt-1 text-sm text-muted-foreground">{p.role}</p>}
      <StoryText project={p}/>

    </article>
  );
}

export function Photos({ payload }: { payload?: string | undefined }) {
  const [root, setRoot] = useState<ProjectCategory>("★ Flagship");
  const [album, setAlbum] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [view, setView] = useState<"Library" | "Collections">("Collections");
  const [q, setQ] = useState("");
  const [prev, setPrev] = useState<{ root: ProjectCategory; view: "Library" | "Collections"; album: string | null } | null>(null);
  useEffect(() => {
    if (!payload) return;
    setQ(""); setView("Collections");
    if (payload.startsWith("cat:")) { const c = resolvePhotoCategory(payload.slice(4)); setRoot(c); setAlbum(null); setOpenId(directCollectionProject[c] ?? null); setPrev(null); }
    else if (payload.startsWith("album:")) { const f = findAlbum(payload.slice(6)); if (f) { setRoot(f.root); setAlbum(f.album.id); setOpenId(null); } }
    else if (projectById(payload)) { setOpenId(payload); if (payload.startsWith("award-")) setRoot("Awards & Achievements"); }
  }, [payload]);
  const r = photoRoots.find(x => x.id === root);
  if (!r) return null;
  const a = r.albums?.find(x => x.id === album);
  const current = openId ? projectById(openId) ?? experienceEvents.find(p=>p.id===openId) : undefined;
  const isAwards = root === "Awards & Achievements";
  const source = q ? (isAwards ? [...albumItems(rootIds(r)), ...experienceEvents] : workProjects) : view === "Library" ? workProjects : albumItems(a?.ids ?? rootIds(r));
  const items = source.filter(p => `${p.title} ${p.subtitle} ${p.summary ?? ""}`.toLowerCase().includes(q.toLowerCase()));
  const select = (id: ProjectCategory) => { const d = directCollectionProject[id]; setPrev(d ? { root, view, album } : null); setRoot(id); setAlbum(null); setOpenId(d ?? null); setQ(""); setView("Collections"); };
  const direct = !!current && directCollectionProject[root] === current.id && !q;
  const goBack = () => { if (direct) { const p = prev ?? { root: "★ Flagship" as ProjectCategory, view: "Collections" as const, album: null }; setRoot(p.root); setView(p.view); setAlbum(p.album); setOpenId(null); setPrev(null); } else if (current) setOpenId(null); else setAlbum(null); };
  const heading = current?.title ?? a?.title ?? (view === "Library" ? "Library" : collectionName(r.id));
  const creative = root === "Campaigns & Creative" && view === "Collections" && !q;
  const awardsView = isAwards && view === "Collections" && !q;
  const awardMetrics = [{label:"National podiums",count:items.filter(p=>/^(champion|1st runner|first runner|2nd runner|second runner)/i.test(p.badge??"")).length},{label:"Champions",count:items.filter(p=>/^champion/i.test(p.badge??"")).length},{label:"1st runner-up",count:items.filter(p=>/^(1st|first) runner/i.test(p.badge??"")).length},{label:"2nd runner-up",count:items.filter(p=>/^(2nd|second) runner/i.test(p.badge??"")).length},{label:"Workshops & sessions",count:2},{label:"Judging panel",count:1}];
  const projectGrid = (entries:Project[]) => <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] items-start gap-5">{entries.map(p => <Button key={p.id} variant="ghost" onClick={() => setOpenId(p.id)} className="h-auto min-w-0 flex-col items-stretch justify-start whitespace-normal p-0 text-left"><div className={`relative ${coverFrame(p)} overflow-hidden rounded-lg`}><ProjectCover project={p}/>{p.badge && <span className="absolute bottom-2 left-2"><Badge tone={tone(p.badge)}>{p.badge}</Badge></span>}</div><p className="mt-2 line-clamp-2 text-sm font-semibold">{p.title}</p>{!p.id.startsWith("bh-") && <p className="text-xs text-muted-foreground">{p.subtitle}</p>}</Button>)}</div>;
  return <div className="flex h-full">
    <aside className="w-52 shrink-0 overflow-y-auto border-r border-border bg-secondary/50 p-2">
      <p className="px-2 py-2 text-xs font-semibold text-muted-foreground">Library</p>
      <Button variant="ghost" className={cn("w-full justify-start", view === "Library" && "bg-accent")} onClick={() => { setView("Library"); setOpenId(null); setQ(""); }}>All Work <span className="ml-auto text-xs">{workProjects.length}</span></Button>
      <p className="px-2 pb-2 pt-5 text-xs font-semibold text-muted-foreground">Collections</p>
      {workRoots.map(x => <Button key={x.id} variant="ghost" className={cn("h-auto min-h-9 w-full justify-start whitespace-normal px-2 text-left text-xs", view === "Collections" && root === x.id && "bg-accent text-primary")} onClick={() => select(x.id)}><span className="flex-1">{collectionName(x.id)}</span><span className="text-muted-foreground">{rootIds(x).length}</span></Button>)}
      <p className="px-2 pb-2 pt-5 text-xs font-semibold text-muted-foreground">Achievements</p>
      <Button variant="ghost" className={cn("h-auto min-h-9 w-full whitespace-normal px-2 text-left text-xs", isAwards && view === "Collections" && "bg-accent text-primary")} onClick={() => select("Awards & Achievements")}><Trophy />Awards & Achievements <span className="ml-auto">8</span></Button>
    </aside>
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex min-h-14 shrink-0 items-center gap-2 border-b border-border px-4">
        {(current || a) && <Button variant="ghost" size="icon" aria-label="Back to albums" onClick={goBack}><ChevronLeft /></Button>}
        <div className="min-w-0 flex-1"><h2 className="truncate text-lg font-bold">{heading}</h2>{!current && !creative && <p className="text-xs text-muted-foreground">{items.length} {items.length === 1 ? "item" : "items"}</p>}</div>
        <label className="flex w-40 items-center gap-2 rounded-md bg-secondary px-2"><Search size={14}/><input aria-label="Search Photos" placeholder="Search" value={q} onChange={e => { setQ(e.target.value); setOpenId(null); }} className="h-8 min-w-0 w-full bg-transparent text-xs outline-none" /></label>
      </header>
      <div className="min-h-0 flex-1 overflow-auto p-5">
        {current ? <ProjectArticle p={current} /> : <>
          {!isAwards && view === "Collections" && <div className="mb-5 flex flex-wrap gap-1">{workRoots.map(x => <Button key={x.id} size="sm" variant={root === x.id ? "secondary" : "ghost"} className="text-[11px]" onClick={() => select(x.id)}>{collectionName(x.id)}</Button>)}</div>}
          {creative ? <CreativeGallery ids={a?.ids ?? rootIds(r)} desktop/> : awardsView ? <><section className="mb-6 rounded-xl border border-border bg-card p-4" aria-label="Awards overview"><h3 className="font-semibold">National competitions</h3><div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-3">{awardMetrics.map(m=><div key={m.label} className="rounded-lg bg-secondary/70 p-3"><strong className="block text-2xl tabular-nums">{m.count}</strong><p className="mt-1 text-xs text-muted-foreground">{m.label}</p></div>)}</div></section><h3 className="mb-4 text-lg font-semibold">Competition gallery</h3>{projectGrid(items)}<section className="mt-8 border-t border-border pt-5" aria-label="Workshops, Judging & Mentorship"><h3 className="mb-4 text-lg font-semibold">Workshops, Judging &amp; Mentorship</h3>{projectGrid(experienceEvents)}</section></> : r.albums && !a && !q && view === "Collections" ? <div className="grid grid-cols-2 items-start gap-5 lg:grid-cols-3">{r.albums.map(x => {
            const cover = albumItems(x.ids)[0];
            return <Button key={x.id} variant="ghost" onClick={() => setAlbum(x.id)} className="h-auto min-w-0 flex-col items-stretch justify-start whitespace-normal p-0 text-left"><div className={`${coverFrame(cover)} overflow-hidden rounded-lg`}>{cover && <ProjectCover project={cover}/>}</div><p className="mt-2 text-sm font-semibold">{x.title}</p><p className="text-xs text-muted-foreground">{x.ids.length} {x.ids.length === 1 ? "item" : "items"}</p></Button>;
          })}</div> : <div className="grid grid-cols-2 items-start gap-5 lg:grid-cols-3">{items.map(p => <Button key={p.id} variant="ghost" onClick={() => setOpenId(p.id)} className="h-auto min-w-0 flex-col items-stretch justify-start whitespace-normal p-0 text-left"><div className={`relative ${coverFrame(p)} overflow-hidden rounded-lg`}><ProjectCover project={p}/>{p.badge && <span className="absolute bottom-2 left-2"><Badge tone={tone(p.badge)}>{p.badge}</Badge></span>}</div><p className="mt-2 line-clamp-2 text-sm font-semibold">{p.title}</p>{!p.id.startsWith("bh-") && <p className="text-xs text-muted-foreground">{p.subtitle}</p>}</Button>)}</div>}
          {!items.length && <p className="py-12 text-center text-sm text-muted-foreground">No matching work.</p>}
        </>}
      </div>
    </div>
  </div>;
}
