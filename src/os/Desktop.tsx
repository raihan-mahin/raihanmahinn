import { useEffect, useState } from "react";
import { FileText, Folder, Trophy, UserRound, Briefcase, MapPinned, BookOpen, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import wallpaper from "@/assets/wallpaper-indigo.jpg";
import { OSProvider, useOS } from "./store";
import type { AppId } from "./apps-registry";
import { MenuBar } from "./MenuBar";
import { Dock } from "./Dock";
import { Window } from "./Window";
import { LockScreen } from "./LockScreen";
import { Spotlight, Launchpad, Shortcuts } from "./Overlays";
import { DesktopWidget } from "./DesktopWidget";
import { Finder } from "./apps/Finder";
import { Notes } from "./apps/Notes";
import { Messages } from "./apps/Messages";
import { Photos } from "./apps/Photos";
import { Preview } from "./apps/Preview";
import { Terminal } from "./apps/Terminal";
import { useMobileViewport } from "@/hooks/use-mobile";
import { IOSShell, plays } from "./mobile/IOS";
import { TravelMap } from "./mobile/TravelMap";
import { Settings, Calendar, Music, TrashApp, Recruiter } from "./apps/Misc";

function DesktopPlaybook() {
  const [filter,setFilter] = useState("All");
  return <div className="h-full overflow-y-auto p-6"><div className="mx-auto max-w-3xl">
    <h2 className="text-2xl font-bold">Make the right message matter.</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Seven marketing approaches grounded in experience and practice.</p>
    <div className="my-5 flex flex-wrap gap-2" aria-label="Filter marketing strategies">{["All","Research","Strategy","Creative","Execution","Learning"].map(group=><Button key={group} size="sm" variant={filter===group?"default":"secondary"} aria-pressed={filter===group} onClick={()=>setFilter(group)}>{group}</Button>)}</div>
    <div className="space-y-3">{plays.filter(play=>filter==="All"||play[1]===filter).map(([title,group,principle,example])=><details key={title} className="group rounded-xl border border-border bg-card p-4">
      <summary className="flex cursor-pointer list-none items-center gap-3"><BookOpen className="shrink-0 text-primary" size={19}/><div className="min-w-0 flex-1"><span className="text-xs font-medium text-muted-foreground">{group}</span><h3 className="mt-1 font-semibold">{title}</h3></div><ChevronDown size={18} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"/></summary>
      <div className="mt-4 space-y-3 border-t border-border pt-4 text-sm leading-relaxed"><p>{principle}</p><div className="rounded-lg bg-secondary p-3"><h4 className="mb-1 text-xs font-semibold text-muted-foreground">In practice</h4><p>{example}</p></div></div>
    </details>)}</div>
  </div></div>;
}

export function AppBody({ id, payload }: { id: AppId; payload?: string | undefined }) {
  switch (id) {
    case "finder": return <Finder />;
    case "notes": return <Notes payload={payload} />;
    case "messages": return <Messages payload={payload}/>;
    case "photos": return <Photos payload={payload} />;
    case "preview": return <Preview />;
    case "terminal": return <Terminal />;
    case "settings": return <Settings />;
    case "calendar": return <Calendar />;
    case "music": return <Music />;
    case "trash": return <TrashApp />;
    case "recruiter": return <Recruiter />;
    case "awards": return <Photos payload={payload ?? "cat:Competitions"} />;
    case "map": return <TravelMap desktop onBack={()=>{}}/>;
    case "playbook": return <DesktopPlaybook/>;
    case "brands": return <Photos payload={payload ?? "cat:XYZ Agency"} />;
    default: return null;
  }
}

function Shell() {
  const os = useOS();
  const mobile = useMobileViewport();
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") { e.preventDefault(); os.setOverlay(os.overlay === "spotlight" ? "none" : "spotlight"); }
      else if (mod && e.key.toLowerCase() === "l") { e.preventDefault(); os.setOverlay("launchpad"); }
      else if (mod && e.key.toLowerCase() === "m" && os.active) { e.preventDefault(); os.minimize(os.active); }
      else if (e.key === "Escape") os.setOverlay("none");
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [os]);

  const icons: { label: string; icon: React.ReactNode; app: AppId; payload?: string | undefined }[] = [
    { label: "For Recruiters", icon: <UserRound size={40} className="text-chrome-foreground" />, app: "recruiter" },
    { label: "Resume PDF", icon: <FileText size={40} className="text-chrome-foreground" />, app: "preview" },
    { label: "Work", icon: <Folder size={44} className="fill-primary/60 text-primary" />, app: "photos", payload: "cat:★ Flagship" },
    { label: "Experience", icon: <Briefcase size={40} className="text-chrome-foreground" />, app: "finder" },
    { label: "Contact.txt", icon: <FileText size={40} className="text-chrome-foreground" />, app: "messages" },
    { label: "Awards", icon: <Trophy size={40} className="text-gold" />, app: "photos", payload: "cat:Awards & Achievements" },
    { label: "Map", icon: <MapPinned size={40} className="text-emerald-300" />, app: "map" },
    { label: "Playbook", icon: <BookOpen size={40} className="text-amber-300" />, app: "playbook" },
  ];

  if (mobile) return <div className="os-mobile-shell"><IOSShell /></div>;
  return (
    <>
    {mobile === undefined && <div className="os-mobile-pending fixed inset-0" aria-hidden="true"><img src={wallpaper} alt="" width={1920} height={1088} className="h-full w-full object-cover" /></div>}
    <div className={cn("os-desktop-shell fixed inset-0 overflow-hidden", os.prefs.theme === "dark" && "dark")}>
      {os.prefs.wallpaper === "image"
        ? <img src={wallpaper} alt="" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        : <div className={cn("absolute inset-0", `wp-${os.prefs.wallpaper}`)} />}
      <h1 className="sr-only">Mahin OS — Raihan Mahin, brand marketing and creative portfolio</h1>
      <MenuBar />
      {os.prefs.showWidget && <DesktopWidget />}
      <div className="absolute right-4 top-12 flex max-h-[calc(100dvh-148px)] flex-col gap-2 overflow-y-auto [scrollbar-width:none]">
        {icons.map((i) => (
          <Button variant="ghost" key={i.label} onDoubleClick={() => os.open(i.app, i.payload)} onClick={(e) => e.detail === 0 && os.open(i.app, i.payload)}
            className="flex h-auto w-20 flex-col items-center gap-1 rounded-lg p-1.5 focus:bg-chrome" title="Double-click to open">
            {i.icon}<span className="text-shadow-soft text-xs font-semibold text-chrome-foreground">{i.label}</span>
          </Button>))}
      </div>
      {os.windows.map((w) => <Window key={w.id} win={w}><AppBody id={w.id} payload={w.payload} /></Window>)}
      <Dock />
      {os.overlay === "spotlight" && <Spotlight />}
      {os.overlay === "launchpad" && <Launchpad />}
      {os.overlay === "shortcuts" && <Shortcuts />}
      {os.locked && <LockScreen />}
    </div>
    </>
  );
}

export function MahinOS() {
  return <OSProvider><Shell /></OSProvider>;
}
