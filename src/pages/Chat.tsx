import { Suspense, lazy, useEffect, useRef, useState, type FormEvent } from "react";
import { SendHorizontal } from "lucide-react";
import { ask, type Message } from "@/lib/assistant";
import { usePlan } from "@/lib/plan";
import { PageHead } from "@/components/Shared";

const Markdown = lazy(() => import("react-markdown"));

const STARTERS = ["What can I do after 12th Commerce without Maths?", "NEET or a B.Sc in Biology: how do I choose?", "How do I explain a design career to my parents?"];

export default function Chat() {
  const plan = usePlan();
  const [log, setLog] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { if (log.length) end.current?.scrollIntoView({ block: "nearest" }); }, [log, busy]);

  const send = async (content: string) => {
    if (!content.trim() || busy) return;
    const next: Message[] = [...log, { role: "user", content: content.trim() }];
    setLog(next); setText(""); setError(""); setBusy(true);
    try {
      const reply = await ask(next, plan);
      setLog([...next, { role: "assistant", content: reply }]);
    } catch (e) {
      setLog(log); setText(content);
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
    setBusy(false);
  };

  return (
    <>
      <PageHead title="Ask the AI"><p>Good for “what is the difference between…” and “where do I start?”. It can be wrong about dates, fees and cut-offs, so check those on the official site.</p></PageHead>
      <div className="wrap mt-8">
        <div className="max-w-3xl">
          <div role="log" aria-live="polite" className="space-y-5">
            {log.map((m, i) => m.role === "user"
              ? <p key={i} className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-sign px-5 pb-2.5 pt-3 text-white [overflow-wrap:anywhere]"><span className="sr-only">You: </span>{m.content}</p>
              : <div key={i} className="rise space-y-3 rounded-2xl rounded-bl-sm paper p-beige on-paper p-5 ring-1 ring-rule [overflow-wrap:anywhere] [&_a]:font-bold [&_a]:text-sign [&_a]:underline [&_h1]:text-xl [&_h2]:text-xl [&_h3]:text-lg [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"><span className="sr-only">Assistant: </span><Suspense fallback={<p>{m.content}</p>}><Markdown>{m.content}</Markdown></Suspense></div>)}
            {busy && <p className="font-semibold text-soft">Thinking…</p>}
          </div>
          {!log.length && (
            <ul className="flex flex-col items-start gap-2">{STARTERS.map((s) => <li key={s}><button className="chip h-auto rounded-xl py-2.5 text-left" onClick={() => send(s)}>{s}</button></li>)}</ul>
          )}
          {error && <p role="alert" className="mt-5 rounded-xl bg-[#f4cbd8] p-4 font-semibold text-[#7f1515]">{error}</p>}
          <form className="mt-6 flex items-end gap-2" onSubmit={(e: FormEvent) => { e.preventDefault(); send(text); }}>
            <label className="flex-1"><span className="sr-only">Your question</span>
              <textarea rows={2} maxLength={1500} className="field resize-none" placeholder="Your question" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(text); } }} />
            </label>
            <button className="btn-go h-[3.25rem] px-4" aria-label="Send" disabled={busy}><SendHorizontal aria-hidden="true" /></button>
          </form>
          <p className="mt-3 text-[0.95rem] text-soft">Your question goes to an AI service{plan.done ? ", along with your quiz result" : ""}. Leave out your full name, phone number and address.</p>
          <div ref={end} className="scroll-mb-10" />
        </div>
      </div>
    </>
  );
}
