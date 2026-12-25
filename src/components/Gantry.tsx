import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, RotateCcw } from "lucide-react";
import { CAREERS, FIELDS } from "@/data/careers";
import { STAGES, SUBJECTS, isOpen, type StageId, type SubjectId } from "@/data/quiz";
import { setPlan } from "@/lib/plan";
import Road from "./Road";

const TILT = { 3: [-40, 0, 40], 4: [-50, -18, 18, 50] } as Record<number, number[]>;

type Board = { id: string; name: string; hi: string; foot?: string };

/** Overhead sign boards. Pick one and you drive under it to the next choice. */
export default function Gantry() {
  const [stage, setStage] = useState<StageId | null>(null);
  const [subject, setSubject] = useState<SubjectId | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [drive, setDrive] = useState(0);
  const say = useRef<HTMLParagraphElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (then: () => void) => {
    if (leaving) return;
    setDrive((d) => d + 1);
    setLeaving(true);
    const wait = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400;
    timer.current = setTimeout(() => { then(); setLeaving(false); say.current?.focus({ preventScroll: true }); }, wait);
  };

  const st = STAGES.find((s) => s.id === stage);
  const open = CAREERS.filter((c) => isOpen(c.need, subject));
  const boards: Board[] = !stage
    ? STAGES.map((s) => ({ id: s.id, name: s.name, hi: s.hi }))
    : SUBJECTS.map((s) => ({ id: s.id, name: s.name, hi: s.hi, foot: `${CAREERS.filter((c) => isOpen(c.need, s.id)).length} careers` }));
  const pick = (id: string) => go(() => {
    if (!stage) setStage(id as StageId);
    else { setSubject(id as SubjectId); setPlan({ stage, subject: id as SubjectId }); }
  });
  const fields = FIELDS.map((f) => ({ name: f.name, n: open.filter((c) => c.field === f.name).length })).filter((f) => f.n).sort((a, b) => b.n - a.n).slice(0, 5);
  const prompt = !stage ? "Where are you now? Pick a sign." : !subject ? st!.ask : `${open.length} careers are open from here.`;

  return (
    <section aria-label="Find your road" className="relative isolate flex min-h-[max(40rem,calc(100svh-4rem))] flex-col overflow-hidden nightsky pb-[13rem] sm:min-h-[max(41rem,min(56rem,calc(100svh-4rem)))] sm:pb-[15rem]">
      <img src="/paper/moon.webp" width={400} height={400} alt="" className="moon" />
      <img src="/paper/cloud0.webp" width={1800} height={552} alt="" className="cloud top-[14%]" />
      <Road drive={drive} />
      <div className="wrap relative pt-9 text-center sm:pt-12">
        <h1 className="mx-auto max-w-[16ch] text-[clamp(2.3rem,6.2vw,4.4rem)]">See every road before you pick one</h1>
        <p ref={say} tabIndex={-1} aria-live="polite" className="mt-3 text-lg font-semibold text-ink focus:outline-none sm:text-xl">{prompt}</p>
      </div>

      <div className="wrap relative mt-7 sm:mt-9">
        {/* The steel frame the boards hang from */}
        <div aria-hidden="true" className="absolute -top-2 bottom-[-9rem] left-1/2 w-[calc(100%-4.5rem)] max-w-[66rem] -translate-x-1/2 border-x-[9px] border-t-[9px] border-[#57515e] sm:w-[calc(100%-2rem)]" />
        <div key={`${stage}-${subject}`} className={`relative mx-auto max-w-[60rem] ${leaving ? "pass" : drive ? "arrive" : ""}`}>
          {!subject ? (
            <ul className={`grid gap-3 sm:gap-4 ${boards.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-4"}`}>
              {boards.map((b, i) => (
                <li key={b.id}>
                  <button onClick={() => pick(b.id)} disabled={leaving} className={`board group flex h-full w-full items-center justify-between gap-3 p-5 text-left transition-colors sm:min-h-[11.5rem] sm:flex-col sm:items-start sm:p-6 ${boards.length === 4 ? "min-h-[8.5rem] flex-col !items-start" : ""}`}>
                    <span className="block">
                      <span className="block text-[clamp(1.25rem,2.2vw,1.65rem)] font-extrabold leading-tight">{b.name}</span>
                      <span lang="hi" className="mt-0.5 block text-lg font-medium leading-snug">{b.hi}</span>
                    </span>
                    <span className="flex w-auto items-end justify-between gap-2 self-center sm:w-full sm:self-auto">
                      <ArrowUp aria-hidden="true" strokeWidth={3.2} className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11" style={{ rotate: `${TILT[boards.length][i]}deg` }} />
                      {b.foot && <span className="whitespace-nowrap pb-0.5 text-[0.95rem] font-semibold">{b.foot}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="board mx-auto max-w-[44rem] p-6 sm:p-8">
              <ul className="space-y-1">
                {fields.map((f) => (
                  <li key={f.name}>
                    <Link to={`/careers?field=${encodeURIComponent(f.name)}&subject=${subject}`} className="flex items-baseline justify-between gap-6 rounded-md px-2 pb-0.5 pt-1.5 text-xl font-bold hover:bg-leaf sm:text-2xl"><span>{f.name}</span><span className="tabular-nums">{f.n}</span></Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-col gap-3 px-2 sm:flex-row">
                <Link to="/quiz" className="btn-stone">Find the ones that fit you</Link>
                <Link to={`/careers?subject=${subject}`} className="btn text-white ring-2 ring-inset ring-white hover:bg-leaf">See all {open.length}</Link>
              </div>
            </div>
          )}
        </div>
      </div>
      {stage && (
        <div className="relative mt-4 text-center">
          <button onClick={() => go(() => { setStage(null); setSubject(null); })} className="btn min-h-[2.75rem] bg-[#f7eedf] px-4 text-night shadow-md hover:bg-stone"><RotateCcw aria-hidden="true" className="h-4 w-4" />Back to the start</button>
        </div>
      )}
    </section>
  );
}
