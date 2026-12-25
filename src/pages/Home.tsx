import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Gantry from "@/components/Gantry";
import { CAREERS, FIELDS, bySlug } from "@/data/careers";
import { ROUTES } from "@/data/routes";
import { QUESTIONS } from "@/data/quiz";
import { match } from "@/lib/match";

const SAMPLE = [0, 0, 0, 1, 0, 0, 0, 3, 1, 0]; // a real run of the quiz, scored by the same code
const LONG = bySlug("cardiologist")!, SHORT = bySlug("cabin-crew")!;

export default function Home() {
  const example = match(SAMPLE, "maths", true, 3);
  return (
    <>
      <Gantry />

      <section className="wrap grid items-center gap-10 pt-20 sm:pt-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)]">Ten questions about you, none about careers</h2>
          <p className="mt-4 text-lg text-soft">If you already knew which career you liked, you would not need a quiz. So we ask what you do when the Wi-Fi dies, or which job you take on annual day.</p>
          <p className="mt-3 text-lg text-soft">Your answers are compared with what {CAREERS.length} careers ask of people. The same answers always give the same result, and each match tells you which answers led to it.</p>
          <Link to="/quiz" className="btn-go mt-7">Take the quiz<ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>
        </div>
        <figure className="rounded-2xl paper p-beige on-paper p-6 ring-1 ring-rule sm:p-8">
          <figcaption className="font-semibold text-soft">One student’s answers</figcaption>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[0, 1, 4].map((i) => <li key={i} className="rounded-lg bg-mist px-3 pb-1 pt-1.5 font-semibold">{QUESTIONS[i].options[SAMPLE[i]].text}</li>)}
            <li className="px-1 pt-1.5 text-soft">and seven more</li>
          </ul>
          <p className="mt-6 font-semibold text-soft">What came out</p>
          <ol className="mt-2 divide-y divide-rule">
            {example.map((m) => (
              <li key={m.career.id} className="py-3">
                <Link to={`/careers/${m.career.slug}`} className="text-xl font-bold hover:text-sign">{m.career.title}</Link>
                <p className="text-soft">Because of {m.because.join(" and ")}.</p>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <section className="wrap pt-24 sm:pt-32">
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,4vw,3rem)]">Some roads are short. Some take twelve years.</h2>
        <p className="mt-4 max-w-[56ch] text-lg text-soft">Every career here shows the whole way there, so you know what you are signing up for.</p>
        <div className="mt-10 space-y-10">
          {[SHORT, LONG].map((c) => (
            <div key={c.id}>
              <h3 className="text-2xl"><Link className="inline-flex min-h-11 items-center hover:text-sign" to={`/careers/${c.slug}`}>{c.title}</Link></h3>
              <ol className="mapfold on-paper lift mt-6 flex flex-col md:flex-row">
                {ROUTES[c.route].steps.map((s, i, all) => (
                  <li key={i} style={{ "--k": i % 2 ? -1 : 1 } as CSSProperties} className={`paper relative flex items-center gap-3 md:block md:flex-1 ${i % 2 ? "p-tan" : "p-beige"}`}>
                    <span aria-hidden="true" className="relative hidden h-9 items-center bg-tar md:-mx-5 md:flex"><span className="h-[3px] w-full bg-[repeating-linear-gradient(90deg,#fff_0_16px,transparent_16px_32px)]" />{i === all.length - 1 && <span className="absolute right-0 h-full w-2 bg-stone" />}</span>
                    <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-sign md:hidden" />
                    <span className="font-semibold leading-snug md:mt-3 md:block">{s.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-24 sm:pt-32">
        <div className="board p-7 sm:p-11">
          <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)]">{CAREERS.length} careers, by field</h2>
          <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <li key={f.name} className="border-b border-white/30">
                <Link to={`/careers?field=${encodeURIComponent(f.name)}`} className="group flex items-baseline justify-between gap-4 rounded px-1 pb-2 pt-3 text-xl font-bold hover:bg-leaf sm:text-2xl"><span>{f.name}</span><span className="tabular-nums">{f.count}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-24 sm:pt-32 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-3xl">Parents get their own page</h2>
          <p className="mt-3 text-lg text-soft">Short guides on streams, new kinds of jobs and exam pressure, in English and <span lang="hi">हिन्दी</span>.</p>
          <Link to="/parents" className="link mt-2 inline-flex min-h-11 items-center">Read the guides</Link>
        </div>
        <div>
          <h2 className="text-3xl">Then talk to someone who does it</h2>
          <p className="mt-3 text-lg text-soft">Ten minutes with a working doctor or engineer beats any website. We help you with what to ask and what to write.</p>
          <Link to="/ask" className="link mt-2 inline-flex min-h-11 items-center">Get your questions</Link>
        </div>
      </section>
    </>
  );
}
