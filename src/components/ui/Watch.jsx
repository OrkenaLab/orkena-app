import { ExternalLink, Play } from "lucide-react";
import { cn } from "@/lib/utils";

// `small` = compact icon button. With `stack` it becomes a full-width labelled button on phones.
export default function Watch({ it, small, stack, className }) {
  if (!it.url) return null;
  const gap = it.kind === "gap";
  const Icon = gap ? ExternalLink : Play;
  return (
    <a href={it.url} target="_blank" rel="noreferrer" title={gap ? "Open algomaster.io" : "Watch video"}
      className={cn("inline-flex items-center no-underline",
        small ? "rounded-lg border border-edge bg-soft p-[7px] text-acc hover:bg-acc hover:text-[#1a120b]"
              : "gap-2 rounded-[9px] bg-linear-to-br from-[#ff7a10] to-[#ffa94d] px-[18px] py-2.5 text-sm font-bold text-[#1a120b] hover:brightness-110",
        small && stack && "mobile:w-full mobile:justify-center mobile:gap-2 mobile:rounded-[9px] mobile:border-0 mobile:bg-linear-to-br mobile:from-[#ff7a10] mobile:to-[#ffa94d] mobile:px-[18px] mobile:py-2.5 mobile:text-sm mobile:font-bold mobile:text-[#1a120b]",
        className)}>
      <Icon size={small ? 14 : 16} fill={gap ? "none" : "currentColor"} />
      {(!small || stack) && <span className={small ? "hidden mobile:inline" : ""}>{gap ? "Open lesson" : "Watch video"}</span>}
    </a>
  );
}
