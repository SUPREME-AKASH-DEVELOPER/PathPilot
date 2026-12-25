import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import type { Career } from "@/data/careers";
import { NEED_TEXT } from "@/data/quiz";
import { toggleSaved, usePlan } from "@/lib/plan";

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="wrap pt-10 sm:pt-14">
      <h1 className="max-w-[22ch] text-[clamp(2.1rem,5vw,3.5rem)]">{title}</h1>
      {children && <div className="mt-4 max-w-[60ch] text-lg text-soft">{children}</div>}
    </div>
  );
}

export function SaveButton({ career, wide }: { career: Career; wide?: boolean }) {
  const on = usePlan().saved.includes(career.id);
  return (
    <button aria-pressed={on} aria-label={wide ? undefined : `Save ${career.title}`} onClick={() => toggleSaved(career.id)}
      className={wide ? (on ? "btn-stone" : "btn-line") : `grid h-11 w-11 shrink-0 place-items-center rounded-lg transition-colors ${on ? "bg-stone text-night" : "hover:bg-mist"}`}>
      <Bookmark aria-hidden="true" className="h-5 w-5" fill={on ? "currentColor" : "none"} />
      {wide && <span>{on ? "Saved" : "Save to my plan"}</span>}
    </button>
  );
}

export function CareerRow({ career, note, children }: { career: Career; note?: string; children?: ReactNode }) {
  return (
    <li className="group relative flex items-start gap-3 border-b border-rule paper p-beige on-paper py-4 pl-5 pr-3 transition-colors first:rounded-t-xl last:rounded-b-xl last:border-0 hover:brightness-[1.03]">
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-bold"><Link to={`/careers/${career.slug}`} className="after:absolute after:inset-0 group-hover:text-sign">{career.title}</Link></h3>
        <p className="mt-1 text-soft">{note ?? NEED_TEXT[career.need]}</p>
        {children}
      </div>
      <div className="relative z-10"><SaveButton career={career} /></div>
    </li>
  );
}
