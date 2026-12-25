import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { CAREERS, FIELDS } from "@/data/careers";
import { SUBJECTS, isOpen, type SubjectId } from "@/data/quiz";
import { CareerRow, PageHead } from "@/components/Shared";

export default function Careers() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "", field = params.get("field"), subject = SUBJECTS.find((s) => s.id === params.get("subject"))?.id as SubjectId | undefined;
  const set = (key: string, value: string | null) => setParams((p) => { if (value) p.set(key, value); else p.delete(key); return p; }, { replace: true });

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = CAREERS.filter((c) => {
    const text = [c.title, c.field, c.about, ...c.exams, ...c.places, ...c.employers].join(" ").toLowerCase();
    return words.every((w) => text.includes(w)) && (!field || c.field === field) && isOpen(c.need, subject);
  });
  const groups = FIELDS.map((f) => ({ name: f.name, items: list.filter((c) => c.field === f.name) })).filter((g) => g.items.length);

  return (
    <>
      <PageHead title={`${CAREERS.length} careers and how to get there`}><p>Search by job, exam, college or employer. Try “NEET”, “ISRO” or “drawing”.</p></PageHead>
      <div className="wrap mt-7">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search careers</span>
          <Search aria-hidden="true" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-soft" />
          <input type="search" value={q} onChange={(e) => set("q", e.target.value)} placeholder="Search careers" className="field pl-12" />
        </label>
        <fieldset className="mt-6">
          <legend className="mb-2 font-bold">What you study, or studied, in 11th and 12th</legend>
          <div className="flex flex-wrap gap-2">
            <button className="chip" aria-pressed={!subject} onClick={() => set("subject", null)}>Anything</button>
            {SUBJECTS.map((s) => <button key={s.id} className="chip" aria-pressed={subject === s.id} onClick={() => set("subject", s.id)}>{s.name}</button>)}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="mb-2 font-bold">Field</legend>
          <div className="flex flex-wrap gap-2">
            <button className="chip" aria-pressed={!field} onClick={() => set("field", null)}>All</button>
            {FIELDS.map((f) => <button key={f.name} className="chip" aria-pressed={field === f.name} onClick={() => set("field", f.name)}>{f.name}</button>)}
          </div>
        </fieldset>
        <p aria-live="polite" className="mt-8 font-semibold text-soft">{list.length === 1 ? "1 career" : `${list.length} careers`}</p>
        {groups.length ? (
          <div className="mt-2 space-y-10">
            {groups.map((g) => (
              <section key={g.name} aria-label={g.name}>
                <h2 className="mb-3 text-2xl">{g.name}</h2>
                <ul className="grid gap-px overflow-hidden rounded-xl bg-rule ring-1 ring-rule md:grid-cols-2 [&>li]:!rounded-none [&>li]:!border-0">
                  {g.items.map((c) => <CareerRow key={c.id} career={c} />)}
                  {g.items.length % 2 === 1 && <li aria-hidden="true" className="hidden paper p-beige on-paper md:block" />}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className="mt-3 rounded-xl paper p-beige on-paper p-8 ring-1 ring-rule">
            <p className="text-xl font-bold">Nothing matches all of that.</p>
            <p className="mt-1 text-soft">Try a shorter search, or take off a filter.</p>
            <button className="btn-go mt-4" onClick={() => setParams({}, { replace: true })}>Clear everything</button>
          </div>
        )}
      </div>
    </>
  );
}
