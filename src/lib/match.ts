import { CAREERS, TRAIT_IDS, type Career, type Trait } from "@/data/careers";
import { QUESTIONS, isOpen, type SubjectId } from "@/data/quiz";

export type Answers = (number | null)[];
type Profile = Record<Trait, number>;

/** How much of each trait you chose, out of the most you could have chosen: 0 to 1. */
export function profile(answers: Answers): Profile {
  const got = Object.fromEntries(TRAIT_IDS.map((t) => [t, 0])) as Profile;
  const max = { ...got };
  QUESTIONS.forEach((q, i) => {
    for (const t of TRAIT_IDS) max[t] += Math.max(...q.options.map((x) => x.traits[t] ?? 0));
    const pick = answers[i];
    if (pick == null) return;
    for (const [t, v] of Object.entries(q.options[pick].traits)) got[t as Trait] += v;
  });
  for (const t of TRAIT_IDS) got[t] /= max[t] || 1;
  return got;
}

const WEIGHTS = [3, 2, 1];

/** Cosine similarity between what you chose and what the career asks for. Same answers, same score, every time. */
function closeness(p: Profile, c: Career) {
  const dot = c.traits.reduce((sum, t, i) => sum + WEIGHTS[i] * p[t], 0);
  const a = Math.hypot(...c.traits.map((_, i) => WEIGHTS[i]));
  const b = Math.hypot(...TRAIT_IDS.map((t) => p[t]));
  return b ? dot / (a * b) : 0;
}

export type Match = { career: Career; score: number; because: string[]; open: boolean };

/** The closest careers, at most two from any one route so the list is not six kinds of doctor. */
export function match(answers: Answers, subject: SubjectId | null, choosing: boolean, limit = 6): Match[] {
  const p = profile(answers);
  const ranked = CAREERS.map((career) => ({ career, score: closeness(p, career), open: isOpen(career.need, subject) }))
    .filter((m) => m.score > 0 && (choosing || m.open))
    .sort((a, b) => b.score - a.score || a.career.title.localeCompare(b.career.title));
  const seen: Record<string, number> = {};
  return ranked
    .filter(({ career }) => (seen[career.route] = (seen[career.route] ?? 0) + 1) <= 2)
    .slice(0, limit)
    .map((m) => ({ ...m, because: reasons(answers, m.career) }));
}

/** The two answers that pulled hardest towards this career. */
function reasons(answers: Answers, c: Career) {
  return answers
    .map((pick, i) => {
      if (pick == null) return { short: "", pull: 0 };
      const opt = QUESTIONS[i].options[pick];
      return { short: opt.short, pull: c.traits.reduce((sum, t, k) => sum + WEIGHTS[k] * (opt.traits[t] ?? 0), 0) };
    })
    .filter((r) => r.pull > 0)
    .sort((a, b) => b.pull - a.pull)
    .slice(0, 2)
    .map((r) => r.short);
}

/** Careers that ask for the same things, for "similar" lists. */
export function similar(c: Career, limit = 4) {
  const v = (x: Career, t: Trait) => WEIGHTS[x.traits.indexOf(t)] ?? 0;
  return CAREERS.filter((x) => x.id !== c.id)
    .map((x) => ({ x, d: TRAIT_IDS.reduce((sum, t) => sum + (v(x, t) - v(c, t)) ** 2, 0) - (x.field === c.field ? 1 : 0) }))
    .sort((a, b) => a.d - b.d || a.x.title.localeCompare(b.x.title))
    .slice(0, limit)
    .map((r) => r.x);
}
