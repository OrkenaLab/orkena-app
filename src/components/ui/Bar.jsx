import { KIND } from "@/lib/kinds";
import { cn } from "@/lib/utils";

export default function Bar({ pct, kind = "video", className }) {
  return (
    <div className={cn("h-2 overflow-hidden rounded bg-track", className)}>
      <i className={cn("block h-full rounded", KIND[kind].bar)} style={{ width: `${pct}%` }} />
    </div>
  );
}
