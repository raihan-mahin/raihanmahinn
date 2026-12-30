import { Button } from "@/components/ui/button";
import { Portrait } from "../Portrait";
import { legendLogo } from "@/data/personalAssets";
import { useRef, useState, type TouchEvent } from "react";
import { Search, Wifi, BatteryFull, Signal, ChevronUp, Lock, BriefcaseBusiness, BookOpen, ChevronRight, ArrowRight, Instagram, MapPinned } from "lucide-react";
import { cn } from "@/lib/utils";
import wallpaper from "@/assets/wallpaper-indigo.jpg";
import { profile, highlights, experience } from "@/data/portfolio";
import { APPS, MOBILE_APPS, type AppId } from "../apps-registry";
import { useOS } from "../store";
import { useClock } from "../useClock";
import { AppIcon } from "../ui";
import { Spotlight } from "../Overlays";
import { AppBody } from "../Desktop";
import { resolvePhotoCategory, type ProjectCategory } from "@/data/portfolio";
import { IOSPage, IOSNotes, IOSPhotos, IOSFiles, IOSSettings, IOSRecruiter } from "./MobileApps";
import { Messages } from "../apps/Messages";
import { Music } from "../apps/Music";
import { TravelMap } from "./TravelMap";

const PAGE1 = MOBILE_APPS;
const DOCK: AppId[] = ["notes", "messages", "photos"];
const label = (id: AppId) => APPS[id].mobileName ?? APPS[id].name;
const time = (d: Date | null) => (d ? d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "") : "");

function StatusBar({ light }: { light?: boolean }) {
  const now = useClock();
  return (
    <div className={cn("pt-safe relative z-20 flex h-12 shrink-0 items-center justify-between px-7 text-[15px] font-semibold", light ? "text-chrome-foreground" : "text-foreground")}>
      <span className="tabular-nums" suppressHydrationWarning>{time(now)}</span>
      <span aria-hidden className="absolute left-1/2 top-[max(env(safe-area-inset-top),8px)] h-[30px] w-[110px] -translate-x-1/2 rounded-full bg-island" />
      <span className="flex items-center gap-1.5"><Signal size={15} /><Wifi size={15} /><BatteryFull size={20} /></span>
    </div>
  );
}

function HomeIndicator({ onTap, light }: { onTap?: () => void; light?: boolean }) {
  return (
    <button aria-label="Go home" onClick={onTap} className="pb-safe flex w-full shrink-0 justify-center pt-2">
      <span className={cn("h-[5px] w-32 rounded-full", light ? "bg-chrome-foreground" : "bg-foreground")} />
    </button>
  );
}

function IOSLock() {
  const os = useOS();
  const now = useClock();
  const y0 = useRef<number | null>(null);
  const [dy, setDy] = useState(0);
  const unlock = () => { os.setLocked(false); os.closeAll(); };
  return (
    <div className="fixed inset-0 z-50 flex flex-col text-chrome-foreground transition-transform"
      style={{ transform: `translateY(${Math.min(0, dy)}px)` }}
      onTouchStart={(e: TouchEvent) => { y0.current = e.touches[0]?.clientY ?? null; }}
      onTouchMove={(e: TouchEvent) => { if (y0.current !== null) setDy((e.touches[0]?.clientY ?? 0) - y0.current); }}
      onTouchEnd={() => { if (dy < -80) unlock(); setDy(0); y0.current = null; }}>
      <img src={wallpaper} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-chrome" />
      <div className="relative flex flex-1 flex-col">
        <StatusBar light />
        <div className="mt-6 flex flex-col items-center animate-fade-up" suppressHydrationWarning>
          <Lock size={18} className="opacity-80" />
          <p className="mt-2 text-lg font-semibold opacity-90">{now ? now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }) : "\u00a0"}</p>
          <p className="text-shadow-soft text-[6.5rem] font-bold leading-none tracking-tighter tabular-nums">{time(now) || "\u00a0"}</p>
        </div>
        <div className="mx-4 mt-8 space-y-2">
          <button onClick={unlock} className="glass flex w-full items-start gap-3 rounded-2xl p-3 text-left text-foreground animate-fade-up">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">RM</div>
            <div className="min-w-0"><p className="flex justify-between text-[13px] font-bold"><span>{profile.shortName}</span><span className="font-normal text-muted-foreground">now</span></p>
              <p className="text-[13px] leading-snug">{profile.headline}. Tap to open my portfolio 👋</p></div>
          </button>
          <button onClick={() => { os.setLocked(false); os.closeAll(); os.open("recruiter"); }} className="glass flex w-full items-center gap-3 rounded-2xl p-3 text-left text-foreground">
            <AppIcon id="recruiter" className="size-10" size={18} /><div><p className="text-[13px] font-bold">Recruiter?</p><p className="text-[13px]">See the 30-second overview</p></div>
          </button>
        </div>
        <button onClick={unlock} className="mt-auto flex flex-col items-center gap-1 pb-3 text-sm font-semibold">
          <ChevronUp size={18} className="animate-bounce" />Swipe up or tap to unlock
        </button>
        <HomeIndicator light onTap={unlock} />
      </div>
    </div>
  );
}

type PortfolioApp = "work" | "playbook" | "map";

function Grid({ ids, linkedIn = false, behance = false, social = false, replaceMusic = false, messagesLast = false, onPortfolio, onTravel }: { ids: AppId[]; linkedIn?: boolean; behance?: boolean; social?: boolean; replaceMusic?: boolean; messagesLast?: boolean; onPortfolio?: (app: PortfolioApp) => void; onTravel?: () => void }) {
  const os = useOS();
  const tileClass = "flex h-auto min-h-[80px] min-w-0 flex-col items-center justify-start gap-1 rounded-none p-0 animate-ios-zoom active:scale-90 hover:bg-transparent [&_svg]:size-[60px]";
  const tileLabel = "text-shadow-soft max-w-full truncate text-[12px] font-medium text-chrome-foreground";
  return <div className="mahin-grid grid w-full shrink-0 snap-center grid-cols-4 content-start gap-x-3 gap-y-2 px-5">
    {ids.map(id => id === "messages" && onTravel ? <Button key={id} variant="ghost" onClick={onTravel} className={tileClass}><span className="grid size-[60px] shrink-0 place-items-center rounded-[15px] bg-gradient-to-br from-teal-300 via-emerald-600 to-sky-800 text-white shadow-md"><MapPinned className="!size-8" strokeWidth={1.8}/></span><span className={tileLabel}>Map</span></Button> : id === "music" && replaceMusic ? <Button key={id} variant="ghost" asChild className={tileClass}><a aria-label="WhatsApp" href="https://wa.me/8801937676140" target="_blank" rel="noreferrer"><span className="grid size-[60px] shrink-0 place-items-center rounded-[15px] bg-[#1fae61] text-white shadow-md"><img src="https://cdn.simpleicons.org/whatsapp/ffffff" alt="" className="size-9 object-contain" /></span><span className={tileLabel}>WhatsApp</span></a></Button> : <Button variant="ghost" key={id} onClick={() => os.open(id)} className={tileClass}><AppIcon id={id} className="size-[60px] shrink-0" /><span className={tileLabel}>{label(id)}</span></Button>)}
    {onPortfolio && ([["playbook", "Playbook", BookOpen, "from-amber-500 to-orange-700"]] as const).map(([id, name, Icon, color]) => <Button key={id} variant="ghost" onClick={() => onPortfolio(id)} className={tileClass}><span className={cn("grid size-[60px] shrink-0 place-items-center rounded-[15px] bg-gradient-to-br text-white shadow-md", color)}><Icon className="!size-7" strokeWidth={1.8} /></span><span className={tileLabel}>{name}</span></Button>)}
    {linkedIn && <Button variant="ghost" asChild className={tileClass}><a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><span aria-hidden="true" className="flex size-[60px] shrink-0 items-center justify-center"><span className="linkedin-icon">in</span></span><span className={tileLabel}>LinkedIn</span></a></Button>}
    {behance && <Button variant="ghost" asChild className={tileClass}><a aria-label="Behance" href="https://www.behance.net/raihanmahin" target="_blank" rel="noreferrer"><span className="grid size-[60px] shrink-0 place-items-center rounded-[15px] bg-blue-600 text-[23px] font-bold tracking-tight text-white shadow-md">Bē</span><span className={tileLabel}>Behance</span></a></Button>}
    {social && ([{name:"GitHub",href:"https://github.com/raihan-mahin",logo:"https://cdn.simpleicons.org/github/ffffff",color:"bg-slate-950 border border-white/15"},{name:"Facebook",href:"https://www.facebook.com/raihan.mahin.779",logo:"https://cdn.simpleicons.org/facebook/ffffff",color:"bg-[#1877f2]"},{name:"Instagram",href:"https://www.instagram.com/sarcastic_plastic_/",logo:"",color:"bg-gradient-to-tr from-amber-400 via-pink-600 to-violet-700"}]).map(({name,href,logo,color}) => <Button key={name} variant="ghost" asChild className={tileClass}><a aria-label={name} href={href} target="_blank" rel="noreferrer"><span className={cn("grid size-[60px] shrink-0 place-items-center rounded-[15px] text-white shadow-md",color)}>{logo ? <img src={logo} alt="" className="size-9 object-contain" /> : <Instagram className="!size-8" strokeWidth={1.9}/>}</span><span className={tileLabel}>{name}</span></a></Button>)}
    {messagesLast && <Button key="messages-last" variant="ghost" onClick={() => os.open("messages")} className={tileClass}><AppIcon id="messages" className="size-[60px] shrink-0" /><span className={tileLabel}>{label("messages")}</span></Button>}
  </div>;
}


const portfolioMotion = `
.mahin-mobile-dock{background:linear-gradient(150deg,rgba(236,244,255,.35),rgba(170,196,243,.18) 55%,rgba(120,157,226,.22));backdrop-filter:blur(28px) saturate(170%);-webkit-backdrop-filter:blur(28px) saturate(170%);border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 8px 24px rgba(3,14,58,.28)}
.mahin-dock-item{transition:transform .32s cubic-bezier(.22,1.35,.4,1);transform-origin:center bottom;filter:drop-shadow(0 3px 4px rgba(0,0,0,.2))}.mahin-dock-item:active{transform:translateY(-5px) scale(1.12)}
@media(prefers-reduced-motion:reduce){.mahin-dock-item{transition:none}}
 .ios-home-scroll .mahin-grid>button>svg:first-child{scale:1.0869565;transform-origin:center}.ios-home-scroll .mahin-grid .linkedin-icon{width:100%;height:100%;translate:none;transform:none;border-radius:15px;display:grid;place-items:center}
.mahin-home-page{justify-content:space-evenly;gap:8px;padding-block:6px 4px}.mahin-home-page > .mahin-grid{flex:none;align-content:start;row-gap:12px}@media(min-height:760px){.mahin-home-page{gap:clamp(10px,1.4dvh,14px);padding-block:8px 4px}.mahin-home-page > section:first-child{padding-block:13px 15px}.mahin-home-page > section:first-child h2{font-size:24px}.mahin-home-page > section:first-child .grid > *{height:38px}.mahin-home-page > section:nth-child(2){min-height:clamp(192px,calc(29dvh + 2px),252px)}.ios-home-scroll .mahin-grid{row-gap:18px}} 
@media(max-height:759px){.mahin-home-shell>div:first-child{height:40px}.ios-home-scroll{--mahin-compact-icon:clamp(48px,calc(100dvh - 607px),60px)}.mahin-home-page{gap:4px;padding-block:2px}.mahin-home-page>section:first-child{padding-block:7px 9px}.mahin-home-page>section:first-child .grid>*{height:31px}.mahin-home-page>section:nth-child(2) button{padding:9px 8px}.mahin-home-page>section:nth-child(2) button>span:nth-child(2){margin-top:4px;gap:3px}.mahin-home-page>section:nth-child(2) button span.grid{width:22px;height:22px}.mahin-home-page>section:nth-child(2) button>span:last-child{margin-top:3px}.mahin-home-page>section:nth-child(2)>div{gap:2px}.ios-home-scroll .mahin-grid{row-gap:12px}.ios-home-scroll .mahin-grid>*{min-height:calc(var(--mahin-compact-icon) + 17px);gap:2px}.ios-home-scroll .mahin-grid>*>:first-child{width:var(--mahin-compact-icon);height:var(--mahin-compact-icon)}.ios-home-scroll .mahin-grid>* svg{max-width:var(--mahin-compact-icon);max-height:var(--mahin-compact-icon)}} 
@keyframes mahin-app-in { from {opacity:0; transform:translateY(22px) scale(.97)} to {opacity:1; transform:none} }
@keyframes mahin-app-out { from {opacity:1;transform:translateY(0) scale(1)} to {opacity:0;transform:translateY(15px) scale(.97)} }
@keyframes mahin-rise { from {opacity:0; transform:translateY(16px)} to {opacity:1;transform:none} }
@keyframes mahin-glow { from {opacity:.25; transform:translate3d(-12%,0,0) scale(.96)} to {opacity:.6;transform:translate3d(8%,-8%,0) scale(1.08)} }
.mahin-app-enter {animation:mahin-app-in .34s cubic-bezier(.2,.8,.2,1) both; transform-origin:center bottom}
.mahin-app-exit {animation:mahin-app-out .18s ease-in both; pointer-events:none}
.mahin-portfolio-hero {position:relative;isolation:isolate}
.mahin-portfolio-hero::before {content:'';position:absolute;inset:-35% -25% auto 30%;height:180%;z-index:-1;background:radial-gradient(ellipse,rgba(129,140,248,.40),transparent 65%);pointer-events:none;animation:mahin-glow 6s ease-in-out infinite alternate}
.mahin-portfolio-hero > * {animation:mahin-rise .48s cubic-bezier(.16,1,.3,1) both}
.mahin-portfolio-hero > :nth-child(2) {animation-delay:60ms}
.mahin-portfolio-hero > :nth-child(3) {animation-delay:110ms}
.mahin-portfolio-hero > :nth-child(4) {animation-delay:160ms}
.mahin-filter {animation:mahin-rise .38s 100ms cubic-bezier(.16,1,.3,1) both}
.mahin-card {animation:mahin-rise .44s cubic-bezier(.16,1,.3,1) both;transition:border-color .24s,box-shadow .24s}
.mahin-card:nth-child(2) {animation-delay:45ms}.mahin-card:nth-child(3) {animation-delay:90ms}.mahin-card:nth-child(4) {animation-delay:135ms}.mahin-card:nth-child(5) {animation-delay:180ms}.mahin-card:nth-child(6) {animation-delay:225ms}
.mahin-card[data-open=true] {border-color:rgba(129,140,248,.55);box-shadow:0 8px 24px rgba(30,41,99,.15)}
.mahin-card > button,.mahin-filter button {transition:background-color .22s,transform .19s,color .22s,border-color .22s}
.mahin-card > button:active,.mahin-filter button:active {transform:scale(.985)}

@keyframes playbook-card-in{0%{opacity:0;transform:translateY(22px) translateX(var(--slide,14px)) scale(.96)}65%{opacity:1;transform:translateY(-3px) scale(1.01)}100%{opacity:1;transform:none}}
@keyframes playbook-example-in{0%{opacity:0;transform:translateY(12px);filter:blur(3px)}100%{opacity:1;transform:none;filter:none}}
@keyframes playbook-icon-in{0%{transform:rotate(-12deg) scale(.8)}65%{transform:rotate(5deg) scale(1.1)}100%{transform:none}}
.mahin-playbook-card{--slide:14px;animation:playbook-card-in .7s cubic-bezier(.18,.85,.25,1) both;animation-delay:calc(var(--play-i,0)*75ms)}
.mahin-playbook-card:nth-child(even){--slide:-14px}.mahin-playbook-card>button>span:first-child{animation:playbook-icon-in .65s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(var(--play-i,0)*75ms + 120ms)}
.mahin-playbook-card[data-open=true] .mahin-playbook-principle{animation:playbook-example-in .5s .06s ease both}.mahin-playbook-card[data-open=true] .mahin-playbook-example{animation:playbook-example-in .6s .14s cubic-bezier(.16,1,.3,1) both}
.mahin-playbook-card[data-open=true]{border-color:rgba(251,146,60,.65);box-shadow:0 8px 24px rgba(251,146,60,.09)}
@media(prefers-reduced-motion:reduce){.mahin-playbook-card,.mahin-playbook-card>button>span:first-child,.mahin-playbook-card[data-open=true] .mahin-playbook-principle,.mahin-playbook-card[data-open=true] .mahin-playbook-example{animation:none}}

.mahin-disclosure {display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .34s cubic-bezier(.16,1,.3,1),opacity .24s ease}
.mahin-disclosure > div {min-height:0;overflow:hidden}
.mahin-disclosure[data-open=true] {grid-template-rows:1fr;opacity:1}
@media(prefers-reduced-motion:reduce){.mahin-app-enter,.mahin-app-exit,.mahin-portfolio-hero::before,.mahin-portfolio-hero > *,.mahin-card,.mahin-filter{animation:none}.mahin-disclosure,.mahin-card,.mahin-card > button,.mahin-filter button{transition:none}}
`;

function IOSHome() {
  const os = useOS();
  const pagesRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [portfolioApp, setPortfolioApp] = useState<PortfolioApp | null>(null);
  const [closingPortfolio, setClosingPortfolio] = useState(false);
  const closePortfolio = () => {
    if (closingPortfolio) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPortfolioApp(null); return; }
    setClosingPortfolio(true);
    window.setTimeout(() => { setPortfolioApp(null); setClosingPortfolio(false); }, 180);
  };
  const goToPage = (index: number) => {
    const el = pagesRef.current;
    if (el) el.scrollTo({ left: index * el.clientWidth });
  };
  return (
    <div className="fixed inset-0 flex flex-col">
      {os.prefs.wallpaper === "image" ? <img src={wallpaper} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <div className={cn("absolute inset-0", `wp-${os.prefs.wallpaper}`)} />}
      <div className="mahin-home-shell relative flex min-h-0 flex-1 flex-col">
        <StatusBar light />
        <div ref={pagesRef} aria-label="Home apps, swipe left or right between pages" tabIndex={0} onScroll={e => { const el = e.currentTarget; if (el.clientWidth) setPage(Math.round(el.scrollLeft / el.clientWidth)); }} className="ios-home-scroll flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain motion-safe:scroll-smooth [scrollbar-width:none]">
          <div className="mahin-home-page flex w-full shrink-0 snap-start flex-col gap-2 overflow-y-auto pt-1 pb-1 [scrollbar-width:none]">
            <section className="home-profile mx-4 shrink-0 rounded-[20px] px-3 py-2.5 text-chrome-foreground">
              <div className="flex items-center gap-2.5"><Portrait className="size-[44px] shrink-0" /><div className="min-w-0"><h2 className="text-[22px] font-bold leading-tight">{profile.shortName}</h2><p className="mt-0.5 text-[12px] leading-snug opacity-75">{profile.headline}</p></div></div>
              <div className="mt-2 grid grid-cols-3 gap-1.5"><Button className="h-8 px-0 text-xs motion-safe:transition-transform active:scale-95" onClick={() => os.open("recruiter")}>Quick View</Button><Button variant="secondary" className="h-8 px-0 text-xs motion-safe:transition-transform active:scale-95" onClick={() => os.open("preview")}>Resume</Button><Button variant="secondary" className="h-8 px-0 text-xs motion-safe:transition-transform active:scale-95" asChild><a href={"mailto:" + profile.email}>Email</a></Button></div>
            </section>
            <section className="mx-4 grid shrink-0 grid-cols-2 items-stretch gap-2.5" aria-label="Career and project widgets">
              <div className="flex min-w-0 flex-col gap-1">
              <button type="button" aria-label="Work — view career experience" onClick={() => setPortfolioApp("work")} className="home-profile flex min-w-0 flex-1 flex-col rounded-[20px] p-2.5 text-left text-chrome-foreground motion-safe:transition-all active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-white">
                <span className="flex items-center justify-between gap-1 text-[15px] font-bold"><span className="flex items-center gap-1.5"><BriefcaseBusiness size={15} />Work</span><ChevronRight size={15} className="shrink-0 opacity-60" /></span>
                <span className="mt-2 flex flex-1 flex-col justify-center gap-1.5">
                  {[
                    { org: "XYZ Agency", title: "XYZ Agency", logo: "" },
                    { org: "BizLearner", title: "Unilever Bangladesh", logo: "/media/logos/unilever.jpg" },
                    { org: "X Integrated Marketing Agency", title: "Integrated Marketing Agency", logo: "https://images.contactout.com/companies/8ad515ca2c0de861a9d8fef2ef6be4db" },
                  ].map(item => <span key={item.org} className="flex min-w-0 items-center gap-1.5">
                    <span className={cn("grid size-7 shrink-0 place-items-center overflow-hidden rounded-md", item.logo ? "bg-white" : "border border-white/15 bg-white/5")}>{item.logo && <img src={item.logo} alt="" referrerPolicy="no-referrer" className="size-full object-contain" onError={e => { e.currentTarget.style.visibility = "hidden"; }} />}</span>
                    <span className="min-w-0 flex-1"><span className="block text-[12px] font-semibold leading-tight">{item.title}</span><span className="mt-0.5 block text-[10px] leading-tight opacity-70">{experience.find(entry => entry.org === item.org)?.period}</span></span>
                  </span>)}
                </span>
                <span className="mt-1.5 text-[10px] font-medium opacity-75">View more experience →</span>
              </button>
              <span className="text-center text-[12px] font-medium text-chrome-foreground text-shadow-soft">Work</span>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
              <button type="button" aria-label="Projects — explore portfolio collections" onClick={() => os.open("photos")} className="flex min-w-0 flex-1 flex-col rounded-[20px] bg-sticky p-2.5 text-left text-sticky-foreground motion-safe:transition-all active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-white">
                <span className="flex items-center justify-between gap-1 text-[15px] font-bold">Start here <ChevronRight size={15} className="shrink-0 opacity-60" /></span>
                <span className="mt-1.5 flex flex-1 flex-col justify-center gap-1.5">{highlights.map(h => <span key={h.value} className="flex items-baseline gap-1.5 text-[12px] leading-tight"><strong className="shrink-0 text-[23px] font-bold tracking-tight">{h.value}</strong><span>{h.value === "7" ? "national podiums" : h.label}</span></span>)}</span>
                <span className="mt-1.5 text-[10px] font-bold">View more projects →</span>
              </button>
              <span className="text-center text-[12px] font-medium text-chrome-foreground text-shadow-soft">Project</span>
              </div>
            </section>
            <Grid ids={[...PAGE1.filter(id => id !== "settings" && id !== "calendar" && id !== "finder"), "awards"]} onPortfolio={setPortfolioApp} onTravel={() => setPortfolioApp("map")} replaceMusic linkedIn />
          </div>
          <div className="w-full shrink-0 snap-start pt-3 pb-2"><Grid ids={PAGE1.filter(id => id === "settings" || id === "calendar" || id === "music" || id === "finder")} behance social messagesLast /></div>
        </div>
        <div className="mb-[3px] flex shrink-0 justify-center gap-1" aria-label="Home page navigation">
          {[0, 1].map(index => <button key={index} type="button" aria-label={`Home page ${index + 1}`} aria-current={page === index ? "page" : undefined} onClick={() => goToPage(index)} className="flex size-5 items-center justify-center"><span className={cn("size-1.5 rounded-full bg-white", page === index ? "opacity-100" : "opacity-40")} /></button>)}
        </div>
        <button onClick={() => os.setOverlay("spotlight")} className="glass mx-auto mb-[10px] flex min-h-8 shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-foreground"><Search size={13} />Search</button>
        <div className="mahin-mobile-dock mx-auto flex w-[280px] max-w-[90%] shrink-0 justify-around rounded-[28px] px-3 py-2 [@media(max-height:700px)]:py-1.5">
          {DOCK.map((id) => <button key={id} aria-label={`Open ${label(id)}`} onClick={() => os.open(id)} className="mahin-dock-item"><AppIcon id={id} className="size-[56px] [@media(max-height:700px)]:size-[50px]" size={28} /></button>)}
        </div>
        <HomeIndicator light />
      </div>
      {portfolioApp && <div className={cn("native-dark fixed inset-0 z-30 flex flex-col overflow-hidden bg-background text-foreground", closingPortfolio ? "mahin-app-exit" : "mahin-app-enter")}><div className="absolute inset-x-0 top-0 z-20"><StatusBar light /></div><div className="relative min-h-0 flex-1"><PortfolioWorkspace key={portfolioApp} app={portfolioApp} onBack={closePortfolio} onProjects={() => { closePortfolio(); os.open("photos", "cat:Featured"); }} /></div><div className="absolute inset-x-0 bottom-0 z-20"><HomeIndicator light onTap={closePortfolio} /></div></div>}
    </div>
  );
}

export const plays = [["Turn research into a decision","Research","Start with a market question, not a creative brief. Audit the existing communication, compare competitors’ positioning, price cues and point-of-sale material, then identify what is missing from the customer journey.","Pureit Bangladesh: I began with audit work, competitor research and campaign planning. This shaped how I approached the brand’s product messaging and retail materials."],["Make ownership change feel seamless","Strategy","Protect the brand promise while making the new company identity consistent. Map every customer-facing touchpoint, establish a clear visual direction, then coordinate the handover across packaging, manuals, retail displays and online listings.","Pureit → A. O. Smith: I helped support the transition across 7+ touchpoints in Bangladesh and Sri Lanka. The priority was to retain Pureit’s identity while aligning the company branding."],["Translate product value into household savings","Strategy","A product benefit becomes persuasive when the customer can connect it to their daily routine. For a water purifier such as Pureit Classic, frame the upfront price alongside the recurring cost and effort of boiling water with gas. Verify the inputs before making a numerical comparison. Then adapt the same value story into digital, print and retail communication.","Illustrative communication concept based on my Pureit work: a simple side-by-side cost comparison for a digital post, an explanatory print visual and an in-store conversation aid. This is a proposed strategy, not a claimed published campaign."],["Make the message memorable","Creative","Build ideas from audience tension and a single core message. Select an engaging hook before choosing the format. Match visual language, pacing and copy to the individual brand instead of repeating a formula.","XYZ Agency: I work on short-form concepts and creative assets for Lux, Lifebuoy and Dove, tailoring the visuals and edit around each brand’s voice."],["Localize without losing identity","Execution","Keep the core brand consistent while adapting language and retail details to the market. Coordinate translated copy, layout and approvals; check that key messages survive the adaptation.","Pureit: I prepared Sri Lanka rollout materials in Sinhala and Tamil, two languages I do not speak, as part of the brand transition."],["Build a coordinated launch system","Execution","Work backwards from launch day. Align product messages across prelaunch materials, online listings and retail displays, with clear ownership, version control and feedback loops.","Pureit: I supported Marina, Wave and Ultima Pro launches and helped build Ultima Pro prelaunch materials from scratch. The team developed 300+ marketing assets across the three launches."],["Turn customer questions into insight","Learning","Recurring questions signal gaps in the customer journey. Categorize feedback, respond in the brand voice, then use patterns to inform clearer messaging, FAQs and campaign execution.","X Integrated Marketing Agency: I managed engagement for five client accounts with a 90% on-time response rate."]];

function PortfolioWorkspace({ app, onBack, onProjects }: { app: PortfolioApp; onBack: () => void; onProjects: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const toggle = (id: string) => setExpanded(prev => prev === id ? null : id);
  if (app === "map") return <TravelMap onBack={onBack} />;
  const isWork = app === "work";
  return <IOSPage title={isWork ? "Work" : "Playbook"} backLabel="Home" onBack={onBack}>
    <div className="mx-4 mb-10 space-y-4">
      <section className="overflow-hidden mahin-portfolio-hero rounded-3xl border border-border bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-5 text-white">
        <p className="text-xs font-medium uppercase tracking-widest text-indigo-200">{isWork ? "Career experience" : "Marketing approach"}</p>
        <h3 className="mt-2 text-2xl font-bold leading-tight">{isWork ? "From brand strategy to execution." : "Make the right message matter."}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{isWork ? "Explore my roles, contributions and lessons across brand marketing, agencies and education." : "A practical framework for translating audience insight into creative ideas and coordinated campaigns."}</p>
        {!isWork && <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-4"><strong className="text-3xl font-bold tabular-nums text-indigo-200">{plays.length}</strong><span className="text-sm leading-tight text-slate-300">marketing approaches<br/>from experience and practice</span></div>}
      </section>
      {isWork ? <div className="space-y-3">
        {experience.map(item => <article key={item.id} data-open={expanded === item.id} className="mahin-card overflow-hidden rounded-2xl border border-border bg-card">
          <button type="button" aria-expanded={expanded === item.id} onClick={() => toggle(item.id)} className="flex w-full items-center gap-3 p-4 text-left">
            <span className={cn("grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl font-bold", item.id === "bizlearner" || item.org === "X Integrated Marketing Agency" || item.id === "legend" ? "bg-white" : "border border-border bg-muted text-muted-foreground")}>{item.id === "bizlearner" ? <img src="/media/logos/unilever.jpg" alt="" className="size-full object-contain p-1" /> : item.org === "X Integrated Marketing Agency" ? <img src="https://images.contactout.com/companies/8ad515ca2c0de861a9d8fef2ef6be4db" alt="" referrerPolicy="no-referrer" className="size-full object-contain" /> : item.id === "legend" ? <img src={legendLogo} alt="Legend International School logo" className="size-full object-contain" style={{transform:"scale(3.05)",transformOrigin:"17.5% 50%",position:"relative",left:"32.5%"}}/> : item.org === "XYZ Agency" ? null : item.org.split(" ").slice(0,2).map(s => s[0]).join("")}</span>
            <span className="min-w-0 flex-1"><strong className="block text-[16px] leading-tight">{item.id === "bizlearner" ? "Unilever Bangladesh" : item.org}</strong><span className="mt-1 block text-sm text-muted-foreground">{item.id === "bizlearner" ? "BizLearner – Marketing" : item.role}</span><span className="mt-1 block text-xs text-muted-foreground">{item.period === item.type ? item.period : `${item.period} · ${item.type}`}</span></span>
            <ChevronRight size={18} className={cn("shrink-0 text-muted-foreground motion-safe:transition-transform", expanded === item.id && "rotate-90")} />
          </button>
          <div className="mahin-disclosure" data-open={expanded === item.id} aria-hidden={expanded !== item.id}><div><div className="space-y-3 border-t border-border px-4 pb-4 pt-3 text-sm leading-relaxed">
            {item.context && <p className="font-medium text-primary">{item.context}</p>}
            {item.clients && <div className="flex flex-wrap gap-1.5">{item.clients.map(client => <span key={client} className="rounded-full bg-muted px-2.5 py-1 text-xs">{client}</span>)}</div>}
            {item.bullets.map((bullet, i) => <p key={i}>{bullet}</p>)}
          </div></div></div>
        </article>)}
      </div> : <>
        <div className="mahin-filter flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Filter marketing strategies">
          {["All","Research","Strategy","Creative","Execution","Learning"].map(group => <button key={group} type="button" aria-pressed={filter === group} onClick={() => { setFilter(group); setExpanded(null); }} className={cn("shrink-0 rounded-full border px-3 py-2 text-xs font-medium", filter === group ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground")}>{group}</button>)}
        </div>
        <div key={filter} className="space-y-3">
          {plays.filter(play => filter === "All" || play[1] === filter).map(([title, group, principle, example], index) => <article key={title} data-open={expanded === title} className="mahin-card mahin-playbook-card overflow-hidden rounded-2xl border border-border bg-card" style={{animationDelay:Math.min(index,6)*75+"ms"}}>
            <button type="button" aria-expanded={expanded === title} onClick={() => toggle(title)} className="flex w-full items-center gap-3 p-4 text-left"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-500/15 text-orange-400"><BookOpen size={20} /></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group}</span><strong className="mt-1 block text-base leading-tight">{title}</strong></span><ChevronRight size={18} className={cn("shrink-0 text-muted-foreground motion-safe:transition-transform", expanded === title && "rotate-90")} /></button>
            <div className="mahin-disclosure" data-open={expanded === title} aria-hidden={expanded !== title}><div><div className="space-y-3 border-t border-border px-4 pb-4 pt-3 text-sm leading-relaxed"><p className="mahin-playbook-principle">{principle}</p><div className="mahin-playbook-example rounded-xl bg-muted p-3"><p className="mb-1 text-xs font-semibold text-muted-foreground">In practice</p><p>{example}</p></div></div></div></div>
          </article>)}
        </div>
      </>}
      <Button onClick={onProjects} className="h-12 w-full justify-between">Explore selected projects <ArrowRight size={18}/></Button>
    </div>
  </IOSPage>;
}

function IOSApp({ id, payload }: { id: AppId; payload?: string | undefined }) {
  const os = useOS();
  const home = () => os.closeAll();
  const cat = payload?.startsWith("cat:") ? resolvePhotoCategory(payload.slice(4)) : undefined;
  const alb = payload?.startsWith("album:") ? payload.slice(6) : undefined;
  const pid = payload && !payload.startsWith("cat:") && !alb ? payload : undefined;
  let body: React.ReactNode;
  switch (id) {
    case "recruiter": body = <IOSRecruiter onHome={home} />; break;
    case "notes": body = <IOSNotes onHome={home} payload={payload} />; break;
    case "messages": body = <Messages mobile onHome={home} payload={payload}/>; break;
    case "photos": body = <IOSPhotos key={payload} onHome={home} initial={cat} initialAlbum={alb} initialPid={pid} />; break;
    case "awards": body = <IOSPhotos onHome={home} initial="Awards & Achievements" title="Awards" initialPid={pid} />; break;
    case "brands": body = <IOSPhotos onHome={home} initial="XYZ Agency" title="XYZ Agency" />; break;
    case "finder": body = <IOSFiles onHome={home} />; break;
    case "settings": body = <IOSSettings onHome={home} />; break;
    case "music": body = <IOSPage title="Music" backLabel="Home" onBack={home} large={false} inset={false}><Music mobile /></IOSPage>; break;
    default: body = <IOSPage title={label(id)} backLabel="Home" onBack={home} large={false} inset={false}><div className="h-[calc(100dvh-140px)]"><AppBody id={id} payload={payload} /></div></IOSPage>;
  }
  return (
    <div className={cn("mahin-app-enter fixed inset-0 z-30 flex flex-col overflow-hidden bg-background text-foreground", ["recruiter", "finder", "notes", "messages", "settings", "music", "photos", "awards"].includes(id) && "native-dark")}>
      <div className="absolute inset-x-0 top-0 z-20"><StatusBar light={["recruiter", "finder", "notes", "messages", "settings", "music", "photos", "awards"].includes(id)} /></div>
      <div className="relative min-h-0 flex-1">{body}</div>
      <div className="absolute inset-x-0 bottom-0 z-20"><HomeIndicator light={["recruiter", "finder", "notes", "messages", "settings", "music", "photos", "awards"].includes(id)} onTap={home} /></div>
    </div>
  );
}

export function IOSShell() {
  const os = useOS();
  const top = os.windows.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
  return (
    <div className={cn("fixed inset-0 overflow-hidden", os.prefs.theme === "dark" && "dark")}>
      <style>{portfolioMotion}</style>
      <h1 className="sr-only">Mahin OS — Raihan Mahin portfolio</h1>
      <div inert={Boolean(top)} aria-hidden={Boolean(top)}><IOSHome /></div>
      {top && <IOSApp key={top.id} id={top.id} payload={top.payload} />}
      {os.overlay === "spotlight" && <Spotlight />}
      {os.locked && <IOSLock />}
    </div>
  );
}
