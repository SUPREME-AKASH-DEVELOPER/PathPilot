import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import { PARENTS } from "@/data/parents";

export default function Parents() {
  const [params, setParams] = useSearchParams();
  const lang = params.get("lang") === "hi" ? "hi" : "en";
  const t = PARENTS[lang];
  return (
    <div lang={lang}>
      <div className="wrap pt-10 sm:pt-14">
        <div role="group" aria-label="Language" className="flex gap-2">
          <button lang="en" className="chip" aria-pressed={lang === "en"} onClick={() => setParams({}, { replace: true })}>English</button>
          <button lang="hi" className="chip" aria-pressed={lang === "hi"} onClick={() => setParams({ lang: "hi" }, { replace: true })}>हिन्दी</button>
        </div>
        <h1 className={`mt-6 max-w-[20ch] text-[clamp(2.1rem,5vw,3.5rem)] ${lang === "hi" ? "!leading-[1.3]" : ""}`}>{t.title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-soft">{t.intro}</p>
      </div>
      <div className="wrap mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
        {t.guides.map((g) => (
          <section key={g.title} className="border-t-[5px] border-stone pt-5">
            <h2 className={`text-2xl ${lang === "hi" ? "!leading-snug" : ""}`}>{g.title}</h2>
            {g.body.map((p) => <p key={p} className="mt-3 text-soft">{p}</p>)}
          </section>
        ))}
      </div>
      <section className="wrap mt-24">
        <div className="board p-7 sm:p-11">
          <h2 className={`text-[clamp(1.7rem,3.6vw,2.5rem)] ${lang === "hi" ? "!leading-snug" : ""}`}>{t.sayTitle}</h2>
          <ul className="mt-6">
            {t.say.map(([a, b]) => (
              <li key={a} className="grid gap-x-10 gap-y-2 border-t border-white/30 py-5 md:grid-cols-2">
                <p><span className="block text-[0.95rem] font-semibold">{t.instead}</span><span className="text-lg">{a}</span></p>
                <p><span className="block text-[0.95rem] font-semibold text-stone">{t.tryThis}</span><span className="text-xl font-bold">{b}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap mt-24 max-w-[52rem]">
        <h2 className={`text-3xl ${lang === "hi" ? "!leading-snug" : ""}`}>{t.faqTitle}</h2>
        <div className="mt-5 divide-y divide-rule border-y border-rule">
          {t.faqs.map((f) => (
            <details key={f.title} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">{f.title}<Plus aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" /></summary>
              {f.body.map((p) => <p key={p} className="pb-5 pr-9 text-soft">{p}</p>)}
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
