import { ExternalLink, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Watch({ it, small }) {
  if (!it.url) return null;
  return (
    <a href={it.url} target="_blank" rel="noreferrer" title={it.kind === "gap" ? "Open algomaster.io" : "Watch video"}
      className={cn("inline-flex items-center no-underline",
        small ? "rounded-lg border border-edge bg-soft p-[7px] text-acc hover:bg-acc hover:text-[#1a120b]"
              : "gap-2 rounded-[9px] bg-linear-to-br from-[#ff7a10] to-[#ffa94d] px-[18px] py-2.5 text-sm font-bold text-[#1a120b] hover:brightness-110")}>
      {it.kind === "gap" ? <ExternalLink size={small ? 14 : 16} /> : <Play size={small ? 14 : 16} fill="currentColor" />}
      {!small && (it.kind === "gap" ? "Open lesson" : "Watch video")}
    </a>
  );
}
