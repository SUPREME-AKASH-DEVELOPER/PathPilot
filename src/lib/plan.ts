import { useSyncExternalStore } from "react";
import type { Answers } from "./match";
import type { StageId, SubjectId } from "@/data/quiz";

/** Everything a visitor saves. It stays in this browser: there is no account and no server copy. */
export type Plan = { stage: StageId | null; subject: SubjectId | null; answers: Answers; done: boolean; saved: string[]; notes: string };
const EMPTY: Plan = { stage: null, subject: null, answers: [], done: false, saved: [], notes: "" };
const KEY = "pathpilot.plan";

function read(): Plan {
  if (typeof window === "undefined") return EMPTY;
  try {
    // The first version kept sign-ups, passwords included, as plain text in the browser. Clear them out.
    for (const k of ["users", "user"]) localStorage.removeItem(k);
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return EMPTY;
  }
}

let plan = read();
const listeners = new Set<() => void>();

export function setPlan(next: Partial<Plan>) {
  plan = { ...plan, ...next };
  try {
    localStorage.setItem(KEY, JSON.stringify(plan));
  } catch {
    // Private windows can refuse storage. The plan still works until the tab closes.
  }
  listeners.forEach((l) => l());
}

export const toggleSaved = (id: string) => setPlan({ saved: plan.saved.includes(id) ? plan.saved.filter((x) => x !== id) : [...plan.saved, id] });
export const clearPlan = () => setPlan(EMPTY);

export const usePlan = () => useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => plan, () => EMPTY);
