import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Printer, RotateCcw } from "lucide-react";
import { CAREERS, TRAITS, TRAIT_IDS } from "@/data/careers";
import { NEED_TEXT, QUESTIONS, STAGES, SUBJECTS, type StageId, type SubjectId } from "@/data/quiz";
import { match, profile } from "@/lib/match";
import { setPlan, usePlan } from "@/lib/plan";
import { CareerRow, PageHead } from "@/components/Shared";

export default function Quiz() {
  const plan = usePlan();
  return plan.done ? <Result /> : <Ask />;
}

/** A milestone that counts down what is left. */
function Milestone({ left }: { left: number }) {
  return (
    <div className="mx-auto w-[6.5rem] overflow-hidden rounded-t-[3.25rem] border-2 border-ink paper p-beige on-paper text-center" role="img" aria-label={`${left} ${left === 1 ? "question" : "questions"} to go`}>
      <div className="grid h-11 place-items-end justify-center bg-stone pb-0.5 text-sm font-bold">To go</div>
      <div className="pb-2 pt-3 text-[2.6rem] font-extrabold leading-none tabular-nums">{left}</div>
    </div>
  );
}

function Ask() {
  const { stage, subject, answers } = usePlan();
  // Steps: 0 stage, 1 subject, then the questions. Start where the visitor left off.
  const [step, setStep] = useState<number | null>(null);
  const at = step ?? (!stage ? 0 : !subject ? 1 : 2 + Math.min(QUESTIONS.length - 1, answers.filter((a) => a != null).length));
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) first.current = false; else head.current?.focus({ preventScroll: true }); }, [at]);

  const q = QUESTIONS[at - 2];
  const title = at === 0 ? "Where are you now?" : at === 1 ? STAGES.find((s) => s.id === stage)?.ask ?? "What did you study?" : q.ask;
  const options = at === 0 ? STAGES.map((s) => s.name) : at === 1 ? SUBJECTS.map((s) => s.name) : q.options.map((o) => o.text);
  const chosen = at === 0 ? STAGES.findIndex((s) => s.id === stage) : at === 1 ? SUBJECTS.findIndex((s) => s.id === subject) : answers[at - 2] ?? -1;

  const choose = (i: number) => {
    if (at === 0) setPlan({ stage: STAGES[i].id as StageId });
    else if (at === 1) setPlan({ subject: SUBJECTS[i].id as SubjectId });
    else {
      const next = QUESTIONS.map((_, k) => (k === at - 2 ? i : answers[k] ?? null));
      const done = at - 2 === QUESTIONS.length - 1 && next.every((a) => a != null);
      setPlan({ answers: next, done });
      if (done) { window.scrollTo({ top: 0, behavior: "instant" }); return; }
    }
    setStep(Math.min(at + 1, QUESTIONS.length + 1));
  };
  const pick = useRef(choose);
  pick.current = choose;
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= options.length && !e.metaKey && !e.ctrlKey && !e.altKey) pick.current(n - 1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [options.length]);

  return (
    <div className="wrap max-w-[46rem] pt-10 sm:pt-14">
      <p className="sr-only">Career quiz</p>
      <Milestone left={QUESTIONS.length + 2 - at} />
      <div aria-hidden="true" className="h-2 rounded-full bg-tar"><div className="h-full rounded-full bg-stone transition-[width] duration-500" style={{ width: `${(at / (QUESTIONS.length + 2)) * 100}%` }} /></div>
      <div key={at} className="rise mt-9">
        <h1 ref={head} tabIndex={-1} className="text-[clamp(1.7rem,4.4vw,2.6rem)] focus:outline-none">{title}</h1>
        {at === 1 && stage === "10" && <p className="mt-3 text-soft">Not sure yet? Pick the closest. You will still see careers from every stream.</p>}
        <ul className="mt-6 space-y-3">
          {options.map((text, i) => (
            <li key={text}>
              <button aria-pressed={chosen === i} onClick={() => choose(i)} className={`flex min-h-[3.75rem] w-full items-center gap-4 rounded-xl px-5 py-3 text-left text-lg font-semibold ring-inset transition-colors ${chosen === i ? "bg-sign text-white" : "paper p-beige on-paper ring-1 ring-rule hover:ring-2 hover:ring-sign"}`}>
                <kbd className={`hidden h-7 w-7 shrink-0 place-items-center rounded-md pt-0.5 font-sans text-sm font-bold md:grid ${chosen === i ? "paper p-beige on-paper text-sign" : "bg-mist text-soft"}`}>{i + 1}</kbd>{text}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex min-h-[2.875rem] items-center justify-between gap-4">
        {at > 0 ? <button className="btn-line" onClick={() => setStep(at - 1)}><ArrowLeft aria-hidden="true" className="h-5 w-5" />Back</button> : <span className="text-soft">About three minutes. No sign-up.</span>}
        {at > 0 && <span className="text-right text-soft">Your answers stay on this device.</span>}
      </div>
    </div>
  );
}

function Result() {
  const { answers, subject, stage } = usePlan();
  const choosing = stage === "10";
  const found = match(answers, subject, choosing);
  const me = profile(answers);
  const top = TRAIT_IDS.map((t) => ({ t, v: me[t] })).sort((a, b) => b.v - a.v);
  const max = top[0].v || 1;
  const study = SUBJECTS.find((s) => s.id === subject)?.name;
  return (
    <>
      <PageHead title={`You lean towards ${TRAITS[top[0].t].name.toLowerCase()} and ${TRAITS[top[1].t].name.toLowerCase()}`}>
        <p>These six careers ask for the same things. Treat them as places to start looking, not as a verdict.</p>
      </PageHead>
      <div className="wrap mt-9 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <section aria-labelledby="fit">
          <h2 id="fit" className="mb-4 text-2xl">Closest first</h2>
          <ol className="rounded-xl ring-1 ring-rule">
            {found.map((m) => (
              <CareerRow key={m.career.id} career={m.career} note={`Because of ${m.because.join(" and ")}.`}>
                <p className={`mt-1 font-semibold ${m.open ? "text-sign" : "text-[#f0bfcf]"}`}>{m.open ? `Open with ${study}` : `Needs ${NEED_TEXT[m.career.need]}`}</p>
              </CareerRow>
            ))}
          </ol>
          {!choosing && <p className="mt-4 text-soft">You studied {study}, so careers that need other subjects from 12th are left out. <Link className="link" to="/careers">See all {CAREERS.length}</Link></p>}
        </section>
        <section aria-labelledby="shape">
          <h2 id="shape" className="mb-4 text-2xl">What your answers say</h2>
          <dl className="space-y-3.5">
            {top.map(({ t, v }) => (
              <div key={t}>
                <dt className="font-bold">{TRAITS[t].name}<span className="font-normal text-soft">: {TRAITS[t].like}</span></dt>
                <dd className="mt-1 h-3 rounded-full bg-[#3d3843]"><span className="sr-only">{Math.round(v * 100)}% of the points on offer</span><span aria-hidden="true" className="block h-full rounded-full bg-sign" style={{ width: `${Math.max(2, (v / max) * 100)}%` }} /></dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <div className="wrap no-print mt-10 flex flex-wrap gap-3">
        <Link to="/ask" className="btn-go">Get questions to ask someone</Link>
        <button className="btn-line" onClick={() => print()}><Printer aria-hidden="true" className="h-5 w-5" />Print this</button>
        <button className="btn-line" onClick={() => { setPlan({ answers: [], done: false, stage: null, subject: null }); window.scrollTo({ top: 0, behavior: "instant" }); }}><RotateCcw aria-hidden="true" className="h-5 w-5" />Start again</button>
      </div>
    </>
  );
}
