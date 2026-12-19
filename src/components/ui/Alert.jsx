import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Alert({ soft, children }) {
  return (
    <div className={cn("flex items-start gap-2.5 rounded-[10px] border px-3.5 py-3 text-sm leading-normal",
      soft ? "mt-2.5 border-[#8a6420] bg-[#3a2a10] text-[#ffe2a8]" : "mt-3.5 border-[#8a3a2a] bg-[#3a1a14] text-[#ffc9bb]")}>
      <AlertTriangle size={soft ? 16 : 18} className="mt-0.5 flex-none" /><span>{children}</span>
    </div>
  );
}
