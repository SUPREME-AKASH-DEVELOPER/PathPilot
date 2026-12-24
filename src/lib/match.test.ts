import { describe, expect, it } from "vitest";
import { CAREERS, TRAIT_IDS } from "@/data/careers";
import { ROUTES } from "@/data/routes";
import { QUESTIONS, SUBJECTS } from "@/data/quiz";
import { match, similar } from "./match";

/** Answers of someone who always leans towards the given traits. */
const pickFor = (traits: string) =>
  QUESTIONS.map((q) => {
    const v = q.options.map((x) => traits.split("").reduce((s, t) => s + ((x.traits as Record<string, number>)[t] ?? 0), 0));
    return v.indexOf(Math.max(...v));
  });

describe("career data", () => {
  it("has a complete entry and a unique address for every career", () => {
    expect(new Set(CAREERS.map((c) => c.slug)).size).toBe(CAREERS.length);
    for (const c of CAREERS) {
      expect(c.about.length, c.title).toBeGreaterThan(30);
      expect(c.traits.every((t) => TRAIT_IDS.includes(t)), c.title).toBe(true);
      expect(ROUTES[c.route].steps.length, c.title).toBeGreaterThan(2);
    }
  });
  it("uses every route", () => expect(new Set(CAREERS.map((c) => c.route)).size).toBe(Object.keys(ROUTES).length));
});

describe("matching", () => {
  it("gives the same answers the same result", () => {
    const a = QUESTIONS.map((_, i) => i % 4);
    expect(match(a, "maths", true)).toEqual(match(a, "maths", true));
  });
  it("always fills six places and gives a reason for each", () => {
    for (let seed = 0; seed < 400; seed++) {
      const a = QUESTIONS.map((_, i) => (seed * 7 + i * (seed % 5) + (seed >> i)) % 4);
      for (const s of SUBJECTS)
        for (const choosing of [true, false]) {
          const m = match(a, s.id, choosing);
          expect(m).toHaveLength(6);
          expect(m.every((x) => x.because.length > 0)).toBe(true);
          if (!choosing) expect(m.every((x) => x.open)).toBe(true);
        }
    }
  });
  it("follows what you choose", () => {
    const fields = (t: string) => match(pickFor(t), null, true).map((m) => m.career.field);
    expect(fields("l")).toContain("Health");
    expect(fields("a")).toContain("Design & arts");
    expect(fields("w")).toContain("Law");
    expect(fields("no")).toContain("Money");
  });
  it("can reach every career", () => {
    const hit = new Set<string>();
    for (let i = 0; i < 20000; i++) {
      let x = (i * 2654435761) % 4 ** 10;
      const a = QUESTIONS.map(() => {
        const r = x % 4;
        x = Math.floor(x / 4);
        return r;
      });
      match(a, null, true).forEach((m) => hit.add(m.career.title));
    }
    expect(CAREERS.filter((c) => !hit.has(c.title)).map((c) => c.title)).toEqual([]);
  }, 60000);
  it("never lists a career as similar to itself", () => {
    for (const c of CAREERS) expect(similar(c)).not.toContain(c);
  });
});
