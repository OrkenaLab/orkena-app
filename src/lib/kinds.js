// Colour classes per day type. Written out in full so Tailwind can see them.
export const KIND = {
  video: { tag: "text-video bg-[#2e1c0d]", dot: "bg-video", bar: "bg-linear-to-r from-[#ff6a00] to-[#ffb347]", edge: "border-l-video" },
  gap:   { tag: "text-gap bg-[#2e2610]",   dot: "bg-gap",   bar: "bg-gap",                                       edge: "border-l-gap" },
  rev:   { tag: "text-rev bg-[#0f2a28]",   dot: "bg-rev",   bar: "bg-rev",                                       edge: "border-l-rev" },
};

// Shared text styles.
export const eyebrow = "mb-2.5 text-xs font-bold tracking-[.09em] text-acc uppercase";
export const muted = "mb-3.5 text-sm mobile:text-[13.5px] leading-normal text-mut";
