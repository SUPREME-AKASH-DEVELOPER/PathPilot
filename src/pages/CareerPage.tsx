import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { TRAITS, bySlug } from "@/data/careers";
import { ROUTES } from "@/data/routes";
import { NEED_TEXT, SUBJECTS, isOpen } from "@/data/quiz";
import { similar } from "@/lib/match";
import { usePlan } from "@/lib/plan";
import { SaveButton } from "@/components/Shared";
import NotFound from "./NotFound";

export default function CareerPage() {
  const c = bySlug(useParams().slug);
  const { subject, stage } = usePlan();
  if (!c) return <NotFound />;
  const route = ROUTES[c.route];
  const study = SUBJECTS.find((s) => s.id === subject);
  return (
    <div className="wrap pt-6 sm:pt-8">
      <Link to="/careers" className="no-print inline-flex min-h-11 items-center gap-1.5 font-bold hover:text-sign"><ArrowLeft aria-hidden="true" className="h-5 w-5" />All careers</Link>
      <div className="board mt-2 p-7 sm:p-11">
        <Link to={`/careers?field=${encodeURIComponent(c.field)}`} className="font-semibold underline-offset-4 hover:underline -my-2 inline-flex min-h-11 items-center">{c.field}</Link>
        <h1 className="mt-1 text-[clamp(2.1rem,6vw,4rem)] [overflow-wrap:anywhere]">{c.title}</h1>
        <p className="mt-4 max-w-[62ch] text-lg">{c.about}</p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <SaveButton career={c} wide />
        <Link to={`/ask?career=${c.slug}`} className="btn-line no-print">Questions to ask someone</Link>
      </div>
      {study && !isOpen(c.need, study.id) && (
        <p className="mt-5 rounded-xl bg-[#f4cbd8] p-4 font-semibold">This one needs {NEED_TEXT[c.need]}. You told us {study.name}. {stage === "10" ? "You can still choose the right subjects." : "Ask a college what your options are before you rule it out."}</p>
      )}

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <section aria-labelledby="road">
          <h2 id="road" className="text-3xl">The road there</h2>
          <ol className="relative mt-7 space-y-8 before:absolute before:bottom-2 before:left-[1.45rem] before:top-2 before:w-3 before:rounded-full before:bg-tar after:absolute after:bottom-4 after:left-[1.72rem] after:top-4 after:w-[2px] after:bg-[repeating-linear-gradient(#fff_0_10px,transparent_10px_20px)]">
            {route.steps.map((s, i) => (
              <li key={i} className="relative flex gap-5">
                <span aria-hidden="true" className="relative z-10 h-[3.6rem] w-[3.6rem] shrink-0 overflow-hidden rounded-t-full border-2 border-ink paper p-beige on-paper text-center text-2xl font-extrabold leading-none"><span className="block h-5 bg-stone" /><span className="block pt-1.5">{i + 1}</span></span>
                <div className="pt-1.5">
                  <h3 className="text-xl">{s.title}</h3>
                  <p className="mt-1 text-soft">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <dl className="space-y-7 self-start rounded-2xl paper p-beige on-paper p-6 ring-1 ring-rule sm:p-8">
          <Fact name="Subjects in 11th and 12th">{NEED_TEXT[c.need]}</Fact>
          <Fact name="Exams">{c.exams.join(", ")}</Fact>
          <Fact name="Some places to study">{c.places.join(", ")}</Fact>
          <Fact name="Who hires">{c.employers.join(", ")}</Fact>
          <Fact name="It suits you if you like">{c.traits.map((t) => TRAITS[t].like).join("; ")}</Fact>
          <Fact name="Pay, roughly"><strong>{c.pay}</strong><span className="mt-1 block text-[0.95rem] text-soft">An estimate we have not checked against a survey. The low end is closer to a first job. Ask people in the work.</span></Fact>
        </dl>
      </div>

      <section aria-labelledby="near" className="no-print mt-20">
        <h2 id="near" className="text-3xl">Close by</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {similar(c).map((x) => <li key={x.id}><Link to={`/careers/${x.slug}`} className="block h-full rounded-xl paper p-beige on-paper p-5 ring-1 ring-rule transition-shadow hover:ring-2 hover:ring-sign"><span className="block text-lg font-bold leading-snug">{x.title}</span><span className="text-soft">{x.field}</span></Link></li>)}
        </ul>
      </section>
    </div>
  );
}

const Fact = ({ name, children }: { name: string; children: React.ReactNode }) => <div><dt className="font-bold">{name}</dt><dd className="mt-0.5 text-soft [&_strong]:text-ink">{children}</dd></div>;
