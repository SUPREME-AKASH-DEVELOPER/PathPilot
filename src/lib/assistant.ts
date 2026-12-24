import { SUBJECTS, STAGES } from "@/data/quiz";
import { match } from "./match";
import type { Plan } from "./plan";

export type Message = { role: "user" | "assistant"; content: string };

/** Sends the conversation to the Supabase `chat` function.
 *  The deployed function reads `message`; the one in this repo reads `messages`. Send both, and accept
 *  either a JSON reply or a stream, so the page works whichever version is live. */
export async function ask(log: Message[], plan: Plan): Promise<string> {
  const about = plan.done ? `Student: ${STAGES.find((s) => s.id === plan.stage)?.name}, ${SUBJECTS.find((s) => s.id === plan.subject)?.name}. Quiz suggested: ${match(plan.answers, plan.subject, plan.stage === "10").map((m) => m.career.title).join(", ")}.\n\n` : "";
  const recent = log.slice(-7, -1).map((m) => `${m.role === "user" ? "Student" : "You"}: ${m.content.slice(0, 1200)}`).join("\n\n");
  const last = log[log.length - 1].content;
  const message = `You help students in India choose courses and careers. Answer in simple words, under 200 words, in the language of the question. Say so when you are not sure.\n\n${about}${recent ? `Conversation so far:\n${recent}\n\n` : ""}Question: ${last}`;

  let res: Response;
  try {
    res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}` },
      body: JSON.stringify({ message, messages: [{ role: "user", content: message }] }),
      signal: AbortSignal.timeout(60_000),
    });
  } catch {
    throw new Error("The assistant did not answer. Check your connection and send it again.");
  }
  if (res.status === 429) throw new Error("Too many questions at once. Wait a minute and send it again.");
  if (!res.ok) throw new Error("The assistant is not available right now. Your question is still in the box.");

  const body = await res.text();
  let reply = "";
  if (res.headers.get("content-type")?.includes("json")) reply = JSON.parse(body).response ?? "";
  else for (const line of body.split("\n")) {
    if (!line.startsWith("data: ") || line.includes("[DONE]")) continue;
    try { reply += JSON.parse(line.slice(6)).choices?.[0]?.delta?.content ?? ""; } catch { /* a keep-alive line */ }
  }
  if (!reply.trim()) throw new Error("The assistant sent back an empty answer. Send it again.");
  return reply;
}
