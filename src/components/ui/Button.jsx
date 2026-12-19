import { cn } from "@/lib/utils";

const BASE = "inline-flex items-center gap-[7px] rounded-[9px] text-sm font-semibold disabled:opacity-45";
const VARIANT = {
  primary: "border-0 bg-acc px-4 py-2.5 text-[#1a120b] enabled:hover:brightness-110",
  ghost: "border border-line bg-transparent px-3.5 py-[9px] text-ink enabled:hover:border-acc enabled:hover:text-acc",
  danger: "border border-line bg-transparent px-3.5 py-[9px] text-ink enabled:hover:border-[#e5484d] enabled:hover:text-[#ff7b80]",
  done: "border border-[#2f7a48] bg-[#16301f] px-3.5 py-[9px] text-ok",
  icon: "border border-line bg-transparent px-2.5 py-2 text-ink enabled:hover:border-acc enabled:hover:text-acc disabled:opacity-35",
};

export const btn = (variant = "ghost", extra) => cn(BASE, VARIANT[variant], extra);

export default function Button({ variant = "ghost", className, ...props }) {
  return <button className={btn(variant, className)} {...props} />;
}
