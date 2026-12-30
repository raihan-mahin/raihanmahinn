import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, RotateCcw, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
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
const storyIds = ["17937177285246821","18099307855860426","18059545097153345","17924183355125064","18078322816894685","18059547350190408","18377290543127076","17966847320914272","18101306530464604","17966615669745865","18055265267329191","18024759728553075","18021149615632123","17843030022200797","18009292750900545","18100947769328680","17985054509274180","17898086762821650","18113188579310826","18012018475736701","17909028134692273","17978771869711762","17968094941853246","17968409359447638","17932526782701896","17906440912911747","17853819344502202","17904299935728449"];
const storyUrl = (index:number) => "https://www.instagram.com/stories/highlights/" + storyIds[index] + "/";

// Boundaries: geoBoundaries, BBS and OCHA ROAP; CC BY 3.0 IGO.
type Point = number[];
type Feature = {properties: Record<string, unknown>; geometry: {type: string; coordinates: unknown}};
type District = {name: string; path: string; x: number; y: number; order: number};
const routeRegions = ["Rajshahi","Jamalpur","Sherpur","Mymensingh","Tangail","Gazipur","Dhaka","Narayanganj","Narsingdi","Brahmanbaria","Habiganj","Moulvibazar","Sylhet","Cumilla","Munshiganj","Chandpur","Lakshmipur","Feni","Khagrachhari","Rangamati","Chattogram","Bandarban","Cox’s Bazar","Bhola","Barishal","Patuakhali","Barguna","Khulna","Satkhira","Jashore"];
const normalize = (s:string) => s.toLowerCase().replace(/[^a-z]/g,"").replace(/district$/,"");
const aliases: Record<string,string> = {comilla:"cumilla",chittagong:"chattogram",barisal:"barishal",jessore:"jashore",maulvibazar:"moulvibazar",moulavibazar:"moulvibazar",maulavibazar:"moulvibazar",moulavibazaar:"moulvibazar",khagrachari:"khagrachhari",brahamanbaria:"brahmanbaria",brahmanbaria:"brahmanbaria",brammanbaria:"brahmanbaria",lakshmipur:"lakshmipur",laxmipur:"lakshmipur",coxsbazar:"coxsbazar",coxbazar:"coxsbazar"};
const canonical = (s:string) => aliases[normalize(s)] ?? normalize(s);
function makeDistricts(features:Feature[]):District[] {
  const polygons = features.map(f=>({name:String(f.properties.shapeName ?? f.properties.ADM2_EN ?? f.properties.NAME_2 ?? f.properties.name ?? ""),rings:(f.geometry.type==="MultiPolygon"?f.geometry.coordinates:[f.geometry.coordinates]) as Point[][][]}));
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  for(const d of polygons) for(const poly of d.rings) for(const ring of poly) for(const p of ring){minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);}
  const cos=Math.cos((minY+maxY)/2*Math.PI/180);
  const scale=Math.min(536/((maxX-minX)*cos),720/(maxY-minY));
  const ox=(600-(maxX-minX)*cos*scale)/2,oy=(760-(maxY-minY)*scale)/2;
  const project=(p:Point)=>[ox+(p[0]-minX)*cos*scale,oy+(maxY-p[1])*scale];
  return polygons.map(d=>{
    const order=routeRegions.findIndex(n=>canonical(n)===canonical(d.name));
    const outer=d.rings.map(p=>p[0]).sort((a,b)=>b.length-a.length)[0];
    const pts=outer.map(project);let area=0,cx=0,cy=0;
    for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],cross=a[0]*b[1]-b[0]*a[1];area+=cross;cx+=(a[0]+b[0])*cross;cy+=(a[1]+b[1])*cross;}
    const x=area?cx/(3*area):pts[0][0],y=area?cy/(3*area):pts[0][1];
    const path=d.rings.map(poly=>poly.map(ring=>"M"+ring.map(p=>project(p).map(n=>n.toFixed(1)).join(",")).join("L")+"Z").join("")).join("");
    return {name:order>=0?routeRegions[order]:d.name,path,x,y,order};
  });
}
function TravelReflection({ ready }: {ready:boolean}) {
  const section = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ready) return;
    if (!section.current || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(true); return; }
    const observer = new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting && e.intersectionRatio>=.4)){setVisible(true);observer.disconnect();}}, {threshold:.4});
    observer.observe(section.current);
    return ()=>observer.disconnect();
  },[ready]);
  return <div ref={section} data-revealed={visible} className="travel-reflection mx-4 mt-2 border-t border-border pt-4">
    <style>{`.travel-reflection[data-revealed=false] .travel-reflection-copy{opacity:0;transform:translateY(14px)}.travel-reflection-copy{transition:opacity .65s ease,transform .65s cubic-bezier(.16,1,.3,1)}.travel-reflection-copy+ .travel-reflection-copy{transition-delay:.12s}@media(prefers-reduced-motion:reduce){.travel-reflection[data-revealed=false] .travel-reflection-copy{opacity:1;transform:none}.travel-reflection-copy{transition:none}}`}</style>
    <p className="travel-reflection-copy text-lg font-semibold leading-snug">I travel to understand people.</p><p className="travel-reflection-copy mt-2 text-sm leading-relaxed text-muted-foreground">Every conversation, local road and shared meal helps me understand how people live, think and connect. Exploring Bangladesh gives me a richer perspective on the people behind the audiences I work with.</p>
  </div>;
}

function DistrictJourney(){
  const [districts,setDistricts]=useState<District[]>([]);
  const [failure,setFailure]=useState(false);
  const [count,setCount]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [focus,setFocus]=useState<string|null>(null);
  const [run,setRun]=useState(0);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let active=true;fetch(base+"geoBoundaries-BGD-ADM2_simplified.geojson").then(r=>{if(!r.ok)throw Error("Map unavailable");return r.json()}).then(data=>{const ds=makeDistricts(data.features);if(active){setDistricts(ds);if(ds.length!==64||ds.filter(d=>d.order>=0).length!==routeRegions.length)setFailure(true);}}).catch(()=>{if(active)setFailure(true)});
    return()=>{active=false};
  },[]);
  const visited=useMemo(()=>districts.filter(d=>d.order>=0).sort((a,b)=>a.order-b.order),[districts]);
  useEffect(()=>{if(!visited.length)return;setFocus(null);if(reduced){setCount(visited.length);setPlaying(false);return;}setCount(0);setPlaying(true);},[visited.length,run,reduced]);
  useEffect(()=>{
    if(!playing||!visited.length)return;
    const duration=3000;let start:number|undefined;let frame=0;let last=0;
    const tick=(now:number)=>{start??=now;const next=Math.min(visited.length,Math.floor((now-start)/duration*visited.length));if(next!==last){last=next;setCount(next);}if(next<visited.length)frame=requestAnimationFrame(tick);else setPlaying(false);};
    frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
  },[playing,visited.length,run]);
  const current=playing?visited[Math.max(0,count-1)]:visited.find(d=>d.name===focus);
  const percentage=Math.round(count/64*100);
  const zoom=playing&&count>0&&count<visited.length?1.28:1;
  const tx=current&&zoom>1?Math.max(600-600*zoom,Math.min(0,300-current.x*zoom)):0;
  const ty=current&&zoom>1?Math.max(760-760*zoom,Math.min(0,380-current.y*zoom)):0;
  const previous=playing&&count>1?visited[count-2]:undefined;
  const final=count===visited.length&&visited.length>0&&!playing;
  const finish=()=>{setPlaying(false);setCount(visited.length);setFocus(null)};
  const choose=(d:District)=>{if(d.order<0)return;finish();setFocus(d.name)};
  return <section aria-label="Bangladesh district journey" className="relative overflow-hidden bg-background text-foreground">
    <style>{`@keyframes district-pulse{0%{r:8;opacity:.8}100%{r:29;opacity:0}} @keyframes district-name{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}} .district-name{animation:district-name .08s ease both}.district-fill{transition:fill .08s ease,stroke .08s ease}.district-camera{transition:transform .13s cubic-bezier(.2,.8,.2,1)}.district-pulse{animation:district-pulse 1.2s ease-out infinite}@media(prefers-reduced-motion:reduce){.district-camera,.district-fill{transition:none}.district-pulse,.district-name{animation:none}}`}</style>
    <div className="flex items-end justify-between gap-3 px-4 pb-1 pt-1">
      <div><div className="text-xs font-semibold uppercase tracking-widest text-teal-400">Bangladesh explored</div><div className="mt-1 flex items-baseline gap-2"><strong className="text-[54px] font-black leading-none tracking-tight tabular-nums text-teal-400">{percentage}%</strong><span className="text-sm font-medium text-muted-foreground">{count} / 64 districts</span></div></div>
      <button type="button" onClick={()=>setRun(r=>r+1)} disabled={!districts.length} className="mb-2 flex items-center gap-1.5 rounded-full bg-secondary px-3 py-2 text-xs font-semibold" aria-label="Replay district journey"><RotateCcw size={15}/>Replay</button>
    </div>
    <div className="relative mt-2 min-h-[400px] w-full bg-background">
      {districts.length>0?<svg viewBox="0 0 600 760" className="block h-auto w-full" role="img" aria-label="Interactive Bangladesh map with individual district boundaries">
        <defs><radialGradient id="journey-glow"><stop stopColor="#17d6ae" stopOpacity=".28"/><stop offset="1" stopColor="#17d6ae" stopOpacity="0"/></radialGradient></defs>
        <g className="district-camera" style={{transform:"translate("+tx+"px,"+ty+"px) scale("+zoom+")",transformOrigin:"0 0"}}>
          <circle cx={300} cy={380} r={310} fill="url(#journey-glow)" opacity=".24"/>
          {districts.map(d=>{const filled=d.order>=0&&d.order<count;const active=current?.name===d.name;return <path key={d.name} data-district={d.name} data-visited={d.order>=0?"true":"false"} data-filled={filled?"true":"false"} d={d.path} fillRule="evenodd" className="district-fill" fill={active?"#9afae3":filled?"#168e89":"#33444d"} stroke={active?"#e1fff3":filled?"#86d9c7":"#60727b"} strokeWidth={active?2.7:1.15} strokeLinejoin="round" onClick={()=>choose(d)} style={{cursor:d.order>=0?"pointer":"default"}}><title>{d.name}{d.order>=0?" · Visited":""}</title></path>})}
          {previous&&current&&count>0&&count<visited.length&&<path d={"M"+previous.x+","+previous.y+" Q"+((previous.x+current.x)/2)+","+((previous.y+current.y)/2-32)+" "+current.x+","+current.y} fill="none" stroke="#a2fce9" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 8" opacity=".8"/>}
          {visited.filter(d=>d.order<count&&!playing).map(d=><g key={"pin-"+d.name} onClick={()=>choose(d)}><circle cx={d.x} cy={d.y} r={4.8} fill="#c7fff2" stroke="#103b38" strokeWidth="1.5"/><title>{d.name}</title></g>)}
          {current&&count>0&&<g transform={"translate("+current.x+","+current.y+")"}><circle className="district-pulse" r="12" fill="none" stroke="#a4ffec" strokeWidth="2.5"/><circle r="7" fill="#f1fff7" stroke="#125d57" strokeWidth="2.5"/><rect x={-Math.max(48,current.name.length*4.8)} y="-40" width={Math.max(96,current.name.length*9.6)} height="26" rx="8" fill="#062a2b" stroke="#a1f3dd" strokeWidth="1"/><text y="-22" textAnchor="middle" fontSize="15" fontWeight="700" fill="#f4fffb">{current.name}</text></g>}
        </g>
      </svg>:<div className="flex min-h-[420px] items-center justify-center px-5 text-center text-sm text-muted-foreground">{failure?"Map could not load. Please refresh.":"Loading district boundaries…"}</div>}
      <div className="mx-4 flex min-h-[45px] items-center justify-between gap-2 border-t border-border py-2">
        <div key={current?.name??"complete"} className="district-name"><p className="text-[16px] font-bold">{current?current.name:final?"All visited districts":playing?"Starting the journey":"Bangladesh"}</p><p className="text-xs text-muted-foreground">{playing?"Animated district-by-district reveal":final?"Tap any highlighted district to see its name":"30 marked districts"}</p></div>
        {playing&&<button type="button" onClick={finish} className="rounded-full border border-border px-3 py-2 text-xs font-semibold">Skip</button>}
      </div>
      <p className="px-4 pb-3 text-[10px] text-muted-foreground">Coverage is by district count, not land area. Map reveal order is illustrative. <a href="https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM2/" target="_blank" rel="noreferrer" className="underline">Boundaries: geoBoundaries · BBS/OCHA · CC BY 3.0 IGO</a></p>
      {failure&&districts.length>0&&<p role="status" className="px-4 text-xs text-amber-500">Some marked districts could not be matched.</p>}
    </div>
    <TravelReflection ready={districts.length>0||failure}/>
    <div className="mx-4 mt-5"><h3 className="text-base font-semibold">Visited districts</h3><div className="mt-2 flex flex-wrap gap-1.5">{visited.map(d=><button key={d.name} type="button" onClick={()=>choose(d)} className={"rounded-full px-2.5 py-1 text-xs "+(d.name===focus?"bg-teal-400 text-slate-950":"bg-secondary text-foreground")}>{d.name}</button>)}</div></div>
  </section>
}



export function TravelMap({ onBack, desktop = false }: {onBack: () => void; desktop?:boolean}) {
  const [assets,setAssets] = useState<Record<string,string>>({});
  const [assetError,setAssetError] = useState(false);

  useEffect(()=>{
    let active=true;
    Promise.all(Array.from({length:6},(_,i)=>fetch(base+"travel-assets-"+(i+1)+".json").then(r=>{if(!r.ok)throw Error("Travel photos unavailable");return r.json() as Promise<Record<string,string>>}))).then(groups=>{if(active)setAssets(Object.assign({},...groups))}).catch(()=>{if(active)setAssetError(true)});
    return ()=>{active=false};
  },[]);

  const [selected,setSelected] = useState<number|null>(null);

  const [query,setQuery] = useState("");
  const touch=useRef<number|null>(null);
  const step=(delta:number)=>setSelected(i=>i===null?null:(i+delta+places.length)%places.length);

  const content = <>
    <style>{"@keyframes travel-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}} @keyframes travel-pulse{0%{opacity:.75;transform:scale(.95)}100%{opacity:0;transform:scale(1.5)}} .travel-enter{animation:travel-rise .55s cubic-bezier(.16,1,.3,1) both} .travel-photo{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s}.travel-photo:active{transform:scale(.97)} @media(prefers-reduced-motion:reduce){.travel-enter{animation:none}.travel-photo{transition:none}}"}</style>
    <div className={desktop ? "grid min-w-0 grid-cols-[minmax(0,410px)_minmax(0,1fr)] items-start gap-5" : ""}>
    <DistrictJourney/>
    <div className={desktop ? "mb-6 min-w-0 space-y-5" : "mx-4 mb-12 mt-8 space-y-5"}>
      <section aria-label="Travel photo gallery">
        <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-bold">Travel memories</h3><span className="text-xs font-medium text-muted-foreground">{places.length} destinations</span></div>
        <p className="mt-1 text-sm text-muted-foreground">Tap a destination to open its Instagram highlight. Preview photos are available separately.</p>{assetError&&<p className="mt-2 text-xs text-muted-foreground">Some preview photos are unavailable; story links still work.</p>}
        <input value={query} onChange={e=>setQuery(e.target.value)} aria-label="Find a destination" placeholder="Find a destination" className="mt-3 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"/>
        <div className="mt-3 grid grid-cols-2 gap-3">{places.map((p,i)=>p.name.toLowerCase().includes(query.toLowerCase())&&<article key={p.name} className="travel-photo overflow-hidden rounded-xl border border-border bg-card shadow-sm"><a href={storyUrl(i)} target="_blank" rel="noreferrer" className="group block"><div className="aspect-[4/3] overflow-hidden bg-secondary"><img loading="lazy" src={assets[p.file]} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"/></div><div className="flex items-center gap-1.5 p-2.5 text-sm font-semibold"><MapPin size={14} className="shrink-0 text-teal-500"/><span className="flex-1">{p.name}</span><ExternalLink size={13} className="text-muted-foreground"/></div></a><button type="button" onClick={()=>setSelected(i)} className="w-full border-t border-border px-2 py-2 text-xs text-muted-foreground">Preview photo</button></article>)}</div>
        {!places.some(p=>p.name.toLowerCase().includes(query.toLowerCase()))&&<p className="py-8 text-center text-sm text-muted-foreground">No matching destination.</p>}
      </section>
    </div>
    </div>
    <Dialog open={selected!==null} onOpenChange={open=>{if(!open)setSelected(null)}}><DialogContent className="native-dark z-[9500] w-[calc(100vw-24px)] max-w-2xl overflow-hidden p-3" onKeyDown={e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)}}>
      {selected!==null&&<><DialogTitle>{places[selected].name}</DialogTitle><DialogDescription>Travel story · {selected+1} of {places.length}</DialogDescription><a href={storyUrl(selected)} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-teal-400">Open Instagram highlight <ExternalLink size={13}/></a><img key={selected} src={assets[places[selected].file]} alt={places[selected].name} className="travel-enter mx-auto max-h-[65dvh] w-full rounded-xl object-contain" onTouchStart={e=>touch.current=e.touches[0]?.clientX??null} onTouchEnd={e=>{const x=e.changedTouches[0]?.clientX;if(x!==undefined&&touch.current!==null&&Math.abs(x-touch.current)>50)step(x<touch.current?1:-1);touch.current=null}}/><div className="flex items-center justify-between"><Button variant="secondary" size="icon" aria-label="Previous destination" onClick={()=>step(-1)}><ChevronLeft/></Button><span className="text-xs text-muted-foreground">{selected+1} / {places.length}</span><Button variant="secondary" size="icon" aria-label="Next destination" onClick={()=>step(1)}><ChevronRight/></Button></div></>}
    </DialogContent></Dialog>
  </>;
  return desktop ? <div className="h-full overflow-auto p-5"><div className="mx-auto max-w-5xl">{content}</div></div> : <IOSPage title="Map" backLabel="Home" onBack={onBack}>{content}</IOSPage>;
}
