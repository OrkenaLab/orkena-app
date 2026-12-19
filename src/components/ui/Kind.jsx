import { KIND } from "@/lib/kinds";
import { cn } from "@/lib/utils";

export default function Kind({ it, className }) {
  return <span className={cn("rounded-md px-[9px] py-[3px] text-[11.5px] font-bold tracking-[.02em] whitespace-nowrap", KIND[it.kind].tag, className)}>{it.phase}</span>;
}

export const Dot = ({ kind, className }) => <i className={cn("inline-block size-2 rounded-full", KIND[kind].dot, className)} />;
