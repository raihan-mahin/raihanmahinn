import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { APPS, DOCK, type AppId } from "./apps-registry";
import { useOS } from "./store";
import { profile } from "@/data/portfolio";
import { AppIcon } from "./ui";
import { DOCK_GAPS, dockLayout } from "@/lib/dock-layout";

export function Dock() {
  const os = useOS();
  const [mx, setMx] = useState<number | null>(null);
  const [viewport, setViewport] = useState(1280);
  const pointerFrame = useRef<number | null>(null);
  const pendingPointer = useRef<number | null>(null);
  const clearPointer = useCallback(() => {
    pendingPointer.current = null;
    if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = null;
    setMx(null);
  }, []);
  const [bouncing, setBouncing] = useState<AppId | null>(null);
  const bounceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(bounceTimer.current), []);
  useEffect(() => {
    const reset = () => { setViewport(window.innerWidth); clearPointer(); };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(any-hover: none), (pointer: coarse)");
    reset();
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    reduced.addEventListener("change", reset);
    coarse.addEventListener("change", reset);
    return () => {
      if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = null;
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      reduced.removeEventListener("change", reset);
      coarse.removeEventListener("change", reset);
    };
  }, [clearPointer]);

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce), (any-hover: none), (pointer: coarse)").matches) { clearPointer(); return; }
    pendingPointer.current = e.clientX;
    if (pointerFrame.current === null) {
      pointerFrame.current = requestAnimationFrame(() => {
        pointerFrame.current = null;
        setMx(pendingPointer.current);
      });
    }
  };

  const layout = dockLayout(os.prefs.magnify ? mx : null, viewport);
  const entries: (AppId | "linkedin")[] = DOCK.flatMap(id => id === "trash" ? ["linkedin", id] : [id]);

  const click = (id: AppId) => {
    const isOpen = os.windows.some((w) => w.id === id);
    if (!isOpen && id !== "launchpad") { clearTimeout(bounceTimer.current); setBouncing(id); bounceTimer.current = setTimeout(() => setBouncing(null), 600); }
    os.open(id);
  };

  return (
    <nav aria-label="Dock" data-magnified={os.prefs.magnify && mx !== null ? "true" : "false"} className="desktop-motion-dock fixed bottom-2 left-1/2 z-[8000] max-w-[calc(100vw-12px)] -translate-x-1/2">
      <style>{`
        .desktop-motion-dock .dock-target {
          transition: width 230ms cubic-bezier(.22,.68,.24,1), height 230ms cubic-bezier(.22,.68,.24,1);
        }
        .desktop-motion-dock[data-magnified="true"] .dock-target {
          transition-duration: 145ms;
          transition-timing-function: cubic-bezier(.2,.75,.25,1);
        }
        .desktop-motion-dock .dock-tooltip {
          display: block;
          opacity: 0;
          visibility: hidden;
          transform: translate(-50%, 5px);
          transition: opacity 150ms ease, transform 180ms cubic-bezier(.18,.76,.26,1), visibility 150ms;
        }
        .desktop-motion-dock .dock-target:hover > .dock-tooltip,
        .desktop-motion-dock .dock-target:focus-visible > .dock-tooltip {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
        }
        .desktop-motion-dock .animate-bounce-dock {
          animation: mh-dock-launch 540ms both;
        }
        @keyframes mh-dock-launch {
          0%,100% { transform: translateY(0); }
          32% { transform: translateY(-17px); animation-timing-function: cubic-bezier(.35,0,.7,1); }
          67% { transform: translateY(0); animation-timing-function: ease-out; }
          82% { transform: translateY(-4px); animation-timing-function: ease-in; }
        }
        @media (prefers-reduced-motion: reduce) {
          .desktop-motion-dock .dock-target, .desktop-motion-dock .dock-tooltip { transition: none !important; }
          .desktop-motion-dock .animate-bounce-dock { animation: none; }
        }
      `}</style>
      <div onPointerMove={move} onPointerLeave={clearPointer} onPointerCancel={clearPointer}
        className="dock-gloss flex items-end gap-1 overflow-x-auto rounded-[26px] px-2 pb-1.5 pt-2 md:overflow-visible" style={{background:"linear-gradient(142deg,rgba(238,246,255,.36),rgba(163,192,243,.20) 53%,rgba(150,182,238,.27))",backdropFilter:"blur(36px) saturate(175%)",WebkitBackdropFilter:"blur(36px) saturate(175%)",border:"1px solid rgba(255,255,255,.48)",boxShadow:"inset 0 1px 1px rgba(255,255,255,.62),inset 0 -1px 1px rgba(255,255,255,.12),0 8px 28px rgba(5,15,54,.34)"}}>
        {entries.map((id, index) => {
          const dimensions = { "--dock-size": `${layout.sizes[index]}px`, "--dock-gap": `${DOCK_GAPS[index]}px` } as CSSProperties;
          if (id === "linkedin") return <div key={id} className="dock-item relative mb-1 shrink-0" style={dimensions}>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn" className="dock-target group relative block rounded-xl">
              <span aria-hidden className="linkedin-icon dock-linkedin">in</span>
              <span className="dock-tooltip glass-strong">LinkedIn</span>
            </a>
          </div>;
          const isOpen = os.windows.some((w) => w.id === id);
          return (
            <div key={id} style={dimensions} className={cn("dock-item relative flex shrink-0 flex-col items-center", id === "trash" && "dock-trash")}>
              <Button variant="ghost" onClick={() => click(id)} aria-label={`Open ${APPS[id].name}`}
                className="dock-target group relative shrink-0 overflow-visible rounded-xl p-0 hover:bg-transparent [&_svg]:size-full" style={{filter:"drop-shadow(0 3px 3px rgba(0,0,0,.17))"}}>
                <span aria-hidden className="pointer-events-none block size-full">
                  <span className={cn("block size-full", bouncing === id && "animate-bounce-dock")}><AppIcon id={id} className="size-full" /></span>
                </span>
                <span className="dock-tooltip glass-strong">{APPS[id].name}</span>
              </Button>
              <span className={cn("mt-0.5 size-1 rounded-full", isOpen ? "bg-foreground/70" : "bg-transparent")} />
            </div>
          );
        })}
      </div>
    </nav>
  );
}
