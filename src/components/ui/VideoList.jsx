import { Play } from "lucide-react";

export default function VideoList({ it }) {
  if (!it.links || !it.links.length) return null;
  return (
    <ul className="mb-4 grid grid-cols-1 gap-1.5">
      {it.links.map((l, i) => (
        <li key={i}>
          <a href={l.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg mobile:justify-center bg-white/5 px-2.5 py-[7px] text-[13.5px] text-ink no-underline hover:bg-acc/20">
            <Play size={12} fill="currentColor" className="flex-none text-acc" />{l.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
