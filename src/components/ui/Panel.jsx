import { cn } from "@/lib/utils";

export default function Panel({ wide, className, children, ...props }) {
  return (
    <section className={cn("rounded-[14px] border border-line bg-card p-5", wide && "col-span-2 mobile:col-span-1", className)} {...props}>
      {children}
    </section>
  );
}

export function PanelTitle({ icon: Icon, children, large, flush }) {
  return (
    <h3 className={cn("flex items-center gap-2 font-semibold", large ? "text-[17px] mobile:text-base" : "text-[15px] mobile:text-sm", !flush && "mb-3.5")}>
      {Icon && <Icon size={17} className="text-acc" />}{children}
    </h3>
  );
}
