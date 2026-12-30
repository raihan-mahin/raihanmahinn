import { useState } from "react";
import { profile } from "@/data/portfolio";
import { profilePortrait } from "@/data/personalAssets";
import { cn } from "@/lib/utils";
export function Portrait({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  return <div className={cn("portrait shrink-0 overflow-hidden rounded-full bg-secondary", className)}>{failed ? <span className="grid h-full place-items-center font-bold">RM</span> : <img src={profilePortrait} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 37%",transform:"scale(1.23)",transformOrigin:"50% 40%"}} alt={profile.shortName} onError={() => setFailed(true)} />}</div>;
}
