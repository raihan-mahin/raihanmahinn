import { useEffect, useRef, useState } from "react";
import { MapPin, RotateCcw, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { IOSPage } from "./MobileApps";

const base = "/media/travel/";
const places = [
  {
    "name": "Habiganj",
    "file": "habiganj.jpg"
  },
  {
    "name": "Chandpur",
    "file": "chandpur.jpg"
  },
  {
    "name": "Munshiganj",
    "file": "munshiganj.jpg"
  },
  {
    "name": "Cox's Bazar",
    "file": "cox-s-bazar.jpg"
  },
  {
    "name": "Lakshmipur",
    "file": "lakshmipur.jpg"
  },
  {
    "name": "Bhola",
    "file": "bhola.jpg"
  },
  {
    "name": "Choumuhoni",
    "file": "choumuhoni.jpg"
  },
  {
    "name": "Feni",
    "file": "feni.jpg"
  },
  {
    "name": "Narsingdi",
    "file": "narsingdi.jpg"
  },
  {
    "name": "Khagrachhari",
    "file": "khagrachhari.jpg"
  },
  {
    "name": "Rangamati",
    "file": "rangamati.jpg"
  },
  {
    "name": "Jashore",
    "file": "jashore.jpg"
  },
  {
    "name": "Satkhira",
    "file": "satkhira.jpg"
  },
  {
    "name": "Nijhum Dwip",
    "file": "nijhum-dwip.jpg"
  },
  {
    "name": "Saint Martin",
    "file": "saint-martin.jpg"
  },
  {
    "name": "Barguna",
    "file": "barguna.jpg"
  },
  {
    "name": "Khoiyachora Falls",
    "file": "khoiyachora-falls.jpg"
  },
  {
    "name": "Bhatiari Lake",
    "file": "bhatiari-lake.jpg"
  },
  {
    "name": "Naval Beach",
    "file": "naval-beach.jpg"
  },
  {
    "name": "Bayezid Link Road",
    "file": "bayezid-link-road.jpg"
  },
  {
    "name": "Sreemangal",
    "file": "sreemangal.jpg"
  },
  {
    "name": "Jamalpur",
    "file": "jamalpur.jpg"
  },
  {
    "name": "Sherpur",
    "file": "sherpur.jpg"
  },
  {
    "name": "Sylhet",
    "file": "sylhet.jpg"
  },
  {
    "name": "Rajshahi",
    "file": "rajshahi.jpg"
  },
  {
    "name": "Kuakata",
    "file": "kuakata.jpg"
  },
  {
    "name": "Gazipur",
    "file": "gazipur.jpg"
  },
  {
    "name": "Bandarban",
    "file": "bandarban.jpg"
  }
] as const;
const regions = ["Rajshahi","Jamalpur","Sherpur","Mymensingh","Tangail","Gazipur","Dhaka","Narayanganj","Narsingdi","Brahmanbaria","Munshiganj","Cumilla","Chandpur","Lakshmipur","Feni","Sylhet","Moulvibazar","Habiganj","Jashore","Satkhira","Khulna","Barishal","Bhola","Patuakhali","Barguna","Khagrachhari","Rangamati","Chattogram","Bandarban","Cox’s Bazar"];


export function TravelMap({ onBack }: {onBack: () => void}) {
  const [assets,setAssets] = useState<Record<string,string>>({});
  const [assetError,setAssetError] = useState(false);
  const map = assets["bangladesh-visited.webp"];
  useEffect(()=>{
    let active=true;
    Promise.all(Array.from({length:6},(_,i)=>fetch(base+"travel-assets-"+(i+1)+".json").then(r=>{if(!r.ok)throw Error("Travel photos unavailable");return r.json() as Promise<Record<string,string>>}))).then(groups=>{if(active)setAssets(Object.assign({},...groups))}).catch(()=>{if(active)setAssetError(true)});
    return ()=>{active=false};
  },[]);
  const [run,setRun] = useState(0);
  const [progress,setProgress] = useState(0);
  const [selected,setSelected] = useState<number|null>(null);
  const [mapOpen,setMapOpen] = useState(false);
  const [query,setQuery] = useState("");
  const touch=useRef<number|null>(null);
  const step=(delta:number)=>setSelected(i=>i===null?null:(i+delta+places.length)%places.length);
  useEffect(()=>{
    if(!map)return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setProgress(1);return;}
    setProgress(0);
    let frame=0, start:number|undefined;
    const tick=(now:number)=>{start??=now;const t=Math.min(1,(now-start)/2000);setProgress(1-Math.pow(1-t,3));if(t<1)frame=requestAnimationFrame(tick)};
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[run,map]);
  return <IOSPage title="Map" backLabel="Home" onBack={onBack}>
    <style>{"@keyframes travel-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}} @keyframes travel-pulse{0%{opacity:.75;transform:scale(.95)}100%{opacity:0;transform:scale(1.5)}} .travel-enter{animation:travel-rise .55s cubic-bezier(.16,1,.3,1) both} .travel-photo{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s}.travel-photo:active{transform:scale(.97)} @media(prefers-reduced-motion:reduce){.travel-enter{animation:none}.travel-photo{transition:none}}"}</style>
    <div className="mx-4 mb-12 space-y-5">
      <section className="travel-enter overflow-hidden rounded-[26px] border border-teal-500/20 bg-gradient-to-br from-teal-950 via-slate-950 to-indigo-950 p-4 text-white">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-teal-200"><MapPin size={17}/>My Bangladesh</div><Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white" size="icon" aria-label="Replay map animation" onClick={()=>setRun(x=>x+1)}><RotateCcw size={17}/></Button></div>
        <h3 className="mt-1 text-2xl font-bold leading-tight">A country worth knowing.</h3>
        {!map && <p role="status" className="mt-3 text-sm text-slate-200">{assetError?"Travel images are temporarily unavailable.":"Loading travel memories…"}</p>}
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_100px] items-center gap-2">
          <button type="button" className="relative overflow-hidden rounded-2xl bg-[#edf6fc] text-left shadow-xl" aria-label="Open full Bangladesh travel map" onClick={()=>setMapOpen(true)}>
            <img src={map} alt="Bangladesh map showing my highlighted visited districts" className="block w-full grayscale" />
            <img src={map} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" style={{clipPath:"inset(0 0 "+((1-progress)*100)+"% 0)"}}/>
            <span className="absolute bottom-1.5 right-1.5 rounded-full bg-slate-900/85 px-2 py-1 text-[10px] text-white">Tap to enlarge</span>
          </button>
          <div className="text-center"><div className="text-[40px] font-black leading-none tracking-tight text-teal-300 tabular-nums"><span className="sr-only">47%</span><span aria-hidden="true">{Math.round(47*progress)}%</span></div><p className="mt-2 text-xs font-medium leading-tight text-slate-200">of Bangladesh explored</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-teal-300 to-sky-400" style={{width:(47*progress)+"%"}}/></div><p className="mt-1.5 text-[10px] leading-snug text-slate-300">Personal estimate</p></div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-200">I travel to listen, not just to see. Every conversation, local road and shared meal helps me understand how people live, think and connect. Exploring Bangladesh gives me a richer perspective on the people behind the audiences I work with.</p>
      </section>
      <section className="travel-enter rounded-2xl border border-border bg-card p-4">
        <h3 className="text-lg font-semibold">Places marked on my map</h3>
        <div className="mt-3 flex flex-wrap gap-1.5">{regions.map((r,i)=><span key={r} className="rounded-full bg-teal-500/10 px-2.5 py-1 text-xs text-foreground" style={{opacity:progress>=1?1:Math.max(.12,Math.min(1,progress*1.4-i/regions.length*.4))}}>{r}</span>)}</div>
      </section>
      <section aria-label="Travel photo gallery">
        <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-bold">Travel memories</h3><span className="text-xs font-medium text-muted-foreground">{places.length} destinations</span></div>
        <p className="mt-1 text-sm text-muted-foreground">Photos from my own travel story highlights.</p>
        <input value={query} onChange={e=>setQuery(e.target.value)} aria-label="Find a destination" placeholder="Find a destination" className="mt-3 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"/>
        <div className="mt-3 grid grid-cols-2 gap-3">{places.map((p,i)=>p.name.toLowerCase().includes(query.toLowerCase())&&<button type="button" key={p.name} className="travel-photo group overflow-hidden rounded-xl border border-border bg-card text-left shadow-sm" onClick={()=>setSelected(i)}><div className="aspect-[4/3] overflow-hidden bg-secondary"><img loading="lazy" src={assets[p.file]} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"/></div><div className="flex items-center gap-1.5 p-2.5 text-sm font-semibold"><MapPin size={14} className="shrink-0 text-teal-500"/>{p.name}</div></button>)}</div>
        {!places.some(p=>p.name.toLowerCase().includes(query.toLowerCase()))&&<p className="py-8 text-center text-sm text-muted-foreground">No matching destination.</p>}
      </section>
    </div>
    <Dialog open={mapOpen} onOpenChange={setMapOpen}><DialogContent className="native-dark z-[9500] max-h-[92dvh] w-[calc(100vw-20px)] max-w-3xl overflow-y-auto p-3"><DialogTitle>My Bangladesh travel map</DialogTitle><DialogDescription>Highlighted districts from my personal map.</DialogDescription><img src={map} alt="My Bangladesh map with Bengali district labels" className="w-full rounded-xl"/></DialogContent></Dialog>
    <Dialog open={selected!==null} onOpenChange={open=>{if(!open)setSelected(null)}}><DialogContent className="native-dark z-[9500] w-[calc(100vw-24px)] max-w-2xl overflow-hidden p-3" onKeyDown={e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)}}>
      {selected!==null&&<><DialogTitle>{places[selected].name}</DialogTitle><DialogDescription>Travel story · {selected+1} of {places.length}</DialogDescription><img key={selected} src={assets[places[selected].file]} alt={places[selected].name} className="travel-enter mx-auto max-h-[65dvh] w-full rounded-xl object-contain" onTouchStart={e=>touch.current=e.touches[0]?.clientX??null} onTouchEnd={e=>{const x=e.changedTouches[0]?.clientX;if(x!==undefined&&touch.current!==null&&Math.abs(x-touch.current)>50)step(x<touch.current?1:-1);touch.current=null}}/><div className="flex items-center justify-between"><Button variant="secondary" size="icon" aria-label="Previous destination" onClick={()=>step(-1)}><ChevronLeft/></Button><span className="text-xs text-muted-foreground">{selected+1} / {places.length}</span><Button variant="secondary" size="icon" aria-label="Next destination" onClick={()=>step(1)}><ChevronRight/></Button></div></>}
    </DialogContent></Dialog>
  </IOSPage>;
}
