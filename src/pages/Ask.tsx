import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, Copy } from "lucide-react";
import { CAREERS, bySlug } from "@/data/careers";
import { ROUTES } from "@/data/routes";
import { PageHead } from "@/components/Shared";

const FIELD_QUESTIONS: Record<string, string[]> = {
  Computing: ["What did you build before your first job, and did anyone look at it?", "How much of your week is writing code, and what is the rest?"],
  Health: ["What is a night shift really like?", "How did you cope the first time something went badly wrong?"],
  "Public service": ["How long did you prepare, and what did you live on meanwhile?", "What was your backup plan?"],
  Money: ["Which exam was worth the effort, and which was not?", "What are the hours like at the busiest time of year?"],
  "Design & arts": ["How do you handle a client who hates your work?", "How long was it before the income was steady?"],
  Engineering: ["Do you spend more time on site or at a desk?", "Does it matter which college you went to?"],
  Science: ["What do you do on a day when the experiment fails?", "How are you paid while you study for a PhD?"],
  Education: ["What takes more time than people think?", "Which students stay in your mind?"],
  Marketing: ["How do people know whether you did a good job?", "What should I be able to do before I apply?"],
  Aviation: ["What did the training cost, and how did you pay for it?", "What does the work do to your sleep and your family time?"],
  "Travel & food": ["What are festivals and weekends like for you?", "Where does this job lead after ten years?"],
  Law: ["How were your first two years paid?", "How much of it is arguing, and how much is reading?"],
};

export default function Ask() {
  const [params, setParams] = useSearchParams();
  const career = bySlug(params.get("career") ?? "") ?? bySlug("software-engineer")!;
  const [name, setName] = useState("");
  const [cls, setCls] = useState("");
  const [copied, setCopied] = useState("");
  const exam = career.exams[0] === "None required" ? null : career.exams[0];
  const questions = [
    "What did you do yesterday, from start to finish?",
    "What part of the job would you give away if you could?",
    `${ROUTES[career.route].steps[1].title}: how did you get through that step, and what would you do differently?`,
    ...FIELD_QUESTIONS[career.field],
    exam ? `Is ${exam} the only way in, or do you work with people who came another way?` : "Do the people you work with have a degree in this?",
    "What does someone earn in their first two years?",
    "If you were in my class today, would you choose it again?",
  ];
  const message = `Hello, I am ${name.trim() || "[your name]"}, ${cls.trim() ? `in ${cls.trim()}` : "[your class and school]"}. I am thinking about becoming ${/^[AEIOU]/.test(career.title) ? "an" : "a"} ${career.title} and would like to hear from someone who does it. Could I ask you a few questions, for ten minutes on the phone or by message, whenever suits you? Thank you.`;
  const copy = async (what: string, text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); } catch { setCopied("failed"); }
    setTimeout(() => setCopied(""), 2500);
  };
  const CopyButton = ({ what, text, children }: { what: string; text: string; children: string }) => (
    <button className="btn-go mt-5" onClick={() => copy(what, text)}>{copied === what ? <Check aria-hidden="true" className="h-5 w-5" /> : <Copy aria-hidden="true" className="h-5 w-5" />}{copied === what ? "Copied" : children}</button>
  );
  return (
    <>
      <PageHead title="Ask someone who does the job"><p>You probably know someone who knows someone. Pick a career, and take these questions with you.</p></PageHead>
      <div className="wrap mt-8">
        <label className="block max-w-md font-bold">Career
          <select className="field mt-1.5 font-semibold" value={career.slug} onChange={(e) => setParams({ career: e.target.value }, { replace: true })}>{CAREERS.map((c) => <option key={c.id} value={c.slug}>{c.title}</option>)}</select>
        </label>
        <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <section aria-labelledby="qs">
            <h2 id="qs" className="text-3xl">Eight questions</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-6 text-lg marker:font-bold marker:text-sign">{questions.map((q) => <li key={q} className="pl-1.5">{q}</li>)}</ol>
            <CopyButton what="questions" text={questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}>Copy the questions</CopyButton>
          </section>
          <section aria-labelledby="msg">
            <h2 id="msg" className="text-3xl">A first message</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="font-bold">Your name<input className="field mt-1.5 font-normal" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label className="font-bold">Class and school<input className="field mt-1.5 font-normal" value={cls} onChange={(e) => setCls(e.target.value)} placeholder="Class 11, City School" /></label>
            </div>
            <p className="mt-4 rounded-xl paper p-beige on-paper p-5 ring-1 ring-rule">{message}</p>
            <CopyButton what="message" text={message}>Copy the message</CopyButton>
            <p className="mt-3 text-soft">What you type stays on this page.</p>
          </section>
        </div>
        <p role="status" className={copied === "failed" ? "mt-4 font-semibold text-[#f4b9cb]" : "sr-only"}>{copied === "failed" ? "Your browser blocked copying. Select the text and copy it yourself." : copied && "Copied"}</p>
        <section aria-labelledby="find" className="mt-20 max-w-3xl">
          <h2 id="find" className="text-3xl">Where to find them</h2>
          <ul className="mt-5 space-y-4 text-lg text-soft">
            <li><strong className="text-ink">Your own circle.</strong> Ask your parents to put one line in the family group. This works more often than people expect.</li>
            <li><strong className="text-ink">Your school.</strong> Teachers keep in touch with old students. Ask for someone who left three to eight years ago.</li>
            <li><strong className="text-ink">Where they work.</strong> A clinic, a workshop or a studio near you. Go at a quiet hour and ask when they could talk.</li>
            <li><strong className="text-ink">Stay safe.</strong> If you have not met the person, tell a parent, keep it to calls or a public place, and never pay for advice.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
