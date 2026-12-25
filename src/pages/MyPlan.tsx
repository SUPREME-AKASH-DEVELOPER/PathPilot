import { useState } from "react";
import { Link } from "react-router-dom";
import { Printer, X } from "lucide-react";
import { CAREERS, TRAITS } from "@/data/careers";
import { ROUTES } from "@/data/routes";
import { NEED_TEXT } from "@/data/quiz";
import { match } from "@/lib/match";
import { clearPlan, setPlan, toggleSaved, usePlan } from "@/lib/plan";
import { CareerRow, PageHead } from "@/components/Shared";

export default function MyPlan() {
  const plan = usePlan();
  const [sure, setSure] = useState(false);
  const saved = plan.saved.map((id) => CAREERS.find((c) => c.id === id)).filter(Boolean);
  const found = plan.done ? match(plan.answers, plan.subject, plan.stage === "10", 3) : [];
  const empty = !saved.length && !plan.done && !plan.notes;
  return (
    <>
      <PageHead title="My plan"><p>Kept in this browser only. There is no account, so clearing your browser data clears this too. Print it if you want a copy.</p></PageHead>
      <div className="wrap mt-10 space-y-16">
        <section aria-labelledby="saved">
          <h2 id="saved" className="text-3xl">{saved.length > 1 ? "Side by side" : "Saved careers"}</h2>
          {saved.length ? (
            <div className="mt-5 overflow-x-auto rounded-xl paper p-beige on-paper ring-1 ring-rule" tabIndex={0} role="region" aria-label="Saved careers, side by side">
              <table className="w-full text-left align-top">
                <thead><tr><td className="sticky left-0 z-10 min-w-[7.5rem] paper p-beige on-paper p-4" />{saved.map((c) => (
                  <th key={c.id} scope="col" className="min-w-[14rem] p-4 align-top"><span className="flex items-start justify-between gap-2"><Link to={`/careers/${c.slug}`} className="text-xl font-extrabold leading-tight hover:text-sign">{c.title}</Link><button onClick={() => toggleSaved(c.id)} aria-label={`Remove ${c.title}`} className="no-print -mr-2 -mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-lg hover:bg-mist"><X aria-hidden="true" className="h-5 w-5" /></button></span></th>
                ))}</tr></thead>
                <tbody>
                  {([["Subjects", (c) => NEED_TEXT[c.need]], ["Exams", (c) => c.exams.join(", ")], ["The road", (c) => ROUTES[c.route].steps.map((s) => s.title).join(" → ")], ["Suits", (c) => c.traits.map((t) => TRAITS[t].name).join(", ")], ["Pay, roughly", (c) => c.pay]] as [string, (c: (typeof CAREERS)[number]) => string][]).map(([name, get]) => (
                    <tr key={name} className="border-t border-rule"><th scope="row" className="sticky left-0 z-10 paper p-beige on-paper p-4 align-top font-bold">{name}</th>{saved.map((c) => <td key={c.id} className="p-4 align-top text-soft">{get(c)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-3 max-w-[56ch] text-lg text-soft">Press the bookmark on any career and it lands here, next to the others you saved. <Link className="link" to="/careers">Look through the careers</Link></p>
          )}
        </section>
        <section aria-labelledby="quiz">
          <h2 id="quiz" className="text-3xl">Quiz result</h2>
          {found.length ? (
            <><ol className="mt-5 max-w-3xl rounded-xl ring-1 ring-rule">{found.map((m) => <CareerRow key={m.career.id} career={m.career} note={`Because of ${m.because.join(" and ")}.`} />)}</ol><Link to="/quiz" className="link mt-4 inline-block py-1">See the full result</Link></>
          ) : <p className="mt-3 text-lg text-soft">Ten questions, about three minutes. <Link className="link" to="/quiz">Take the quiz</Link></p>}
        </section>
        <section aria-labelledby="notes" className="max-w-3xl">
          <h2 id="notes" className="text-3xl"><label htmlFor="n">Notes</label></h2>
          <textarea id="n" rows={7} className="field mt-4" value={plan.notes} onChange={(e) => setPlan({ notes: e.target.value })} placeholder="Dates to remember, things people told you, colleges to call" />
        </section>
        {!empty && (
          <div className="no-print flex flex-wrap items-center gap-3">
            <button className="btn-go" onClick={() => print()}><Printer aria-hidden="true" className="h-5 w-5" />Print my plan</button>
            {sure ? <><button className="btn bg-[#9b1c1c] text-white hover:bg-[#7f1515]" onClick={() => { clearPlan(); setSure(false); }}>Yes, clear it all</button><button className="btn-line" onClick={() => setSure(false)}>Keep it</button></> : <button className="btn-line" onClick={() => setSure(true)}>Clear my plan</button>}
          </div>
        )}
      </div>
    </>
  );
}
