import list from "./careers.json";
import { ROUTES, type Need, type RouteId } from "./routes";

/** What a career asks of you. The quiz measures the same eight things. */
export const TRAITS = {
  n: { name: "Numbers", like: "working things out with numbers" },
  b: { name: "Building", like: "making things work" },
  l: { name: "Living things", like: "how bodies, plants and animals work" },
  w: { name: "Words", like: "reading, writing and arguing a point" },
  a: { name: "Making it look right", like: "drawing, design and sound" },
  p: { name: "People", like: "helping and understanding people" },
  e: { name: "Taking charge", like: "leading, selling and taking risks" },
  o: { name: "Getting it exact", like: "rules, order and detail" },
  f: { name: "Out and about", like: "being on your feet, away from a desk" },
} as const;
export type Trait = keyof typeof TRAITS;
export const TRAIT_IDS = Object.keys(TRAITS) as Trait[];

// id: [route, traits in order of importance, needs a different subject from the route's]
const TAGS: Record<string, [RouteId, string, Need?]> = {
  "tech-1": ["data", "nbo"], "tech-2": ["software", "bno"], "tech-3": ["design", "abp"], "tech-4": ["software", "bon"], "tech-5": ["software", "bo"],
  "tech-6": ["software", "obn"], "tech-7": ["data", "nb"], "tech-8": ["software", "bne"], "tech-9": ["software", "bae"], "tech-10": ["software", "ba"],
  "tech-11": ["software", "obn"], "tech-12": ["software", "bao"], "tech-13": ["software", "bae"], "tech-14": ["data", "bna"], "tech-15": ["data", "bnw"],
  "med-1": ["doctor", "lpo"], "med-2": ["superspecialist", "lop"], "med-3": ["superspecialist", "lob"], "med-4": ["specialist", "plo"], "med-5": ["specialist", "lpa"],
  "med-6": ["specialist", "plw"], "med-7": ["specialist", "lo"], "med-8": ["pharma", "loe"], "med-9": ["pharma", "lon"], "med-10": ["physio", "plf"],
  "med-11": ["dentist", "lap"], "med-12": ["publichealth", "plw"],
  "gov-1": ["upsc", "epw"], "gov-2": ["upsc", "fpe"], "gov-3": ["forest", "flo"], "gov-4": ["bank", "nop"], "gov-5": ["ssc", "on"], "gov-6": ["upsc", "oef"],
  "gov-7": ["forces", "feo"], "gov-8": ["intel", "owf"], "gov-9": ["ssc", "of"], "gov-10": ["psu", "beo"], "gov-11": ["judge", "wop"],
  "edu-1": ["professor", "wpn"], "edu-2": ["teacher", "pe"], "edu-3": ["counsellor", "pw"], "edu-4": ["learning", "wap"], "edu-5": ["teacher", "pl"],
  "edu-6": ["learning", "awb"], "edu-7": ["policy", "wnp"], "edu-8": ["professor", "wno"], "edu-9": ["teacher", "pw"],
  "fin-1": ["banker", "ne"], "fin-2": ["ca", "on"], "fin-3": ["banker", "no"], "fin-4": ["banker", "pne"], "fin-5": ["banker", "now"], "fin-6": ["actuary", "no"],
  "fin-7": ["banker", "no"], "fin-8": ["ca", "onp"], "fin-9": ["cs", "ow"], "fin-10": ["banker", "npo"],
  "cre-1": ["design", "aw"], "cre-2": ["film", "aew"], "cre-3": ["design", "ae"], "cre-4": ["design", "ab"], "cre-5": ["design", "apo"], "cre-6": ["craft", "awe"],
  "cre-7": ["craft", "af"], "cre-8": ["marketing", "wae"], "cre-9": ["design", "aew"], "cre-10": ["craft", "ab"],
  "mkt-1": ["management", "epn"], "mkt-2": ["marketing", "ewn"], "mkt-3": ["marketing", "wpe"], "mkt-4": ["management", "ep"], "mkt-5": ["management", "ea"],
  "mkt-6": ["marketing", "nwp"], "mkt-7": ["marketing", "aw"], "mkt-8": ["management", "enb"],
  "eng-1": ["btech", "bfn"], "eng-2": ["btech", "bne"], "eng-3": ["btech", "bno"], "eng-4": ["btech", "bno"], "eng-5": ["btech", "bn"], "eng-6": ["btech", "bf"],
  "eng-7": ["btech", "bl"], "eng-8": ["btech", "bnl"], "eng-9": ["btech", "blf"], "eng-10": ["architect", "abn"],
  "sci-1": ["research", "nlw"], "sci-2": ["lifescience", "lb"], "sci-3": ["pharma", "lo"], "sci-4": ["research", "nbw", "maths"], "sci-5": ["lifescience", "lfw"],
  "sci-6": ["lifescience", "lo"], "sci-7": ["lifescience", "ln", "biology"], "sci-8": ["research", "lfn"],
  "hosp-1": ["hotel", "peo"], "hosp-2": ["hotel", "afe"], "hosp-3": ["tourism", "pwf"], "hosp-4": ["tourism", "epf"], "hosp-5": ["tourism", "pf"],
  "avi-1": ["pilot", "fob"], "avi-2": ["ame", "bof"], "avi-3": ["atc", "on"], "avi-4": ["crew", "pf"], "avi-5": ["btech", "bn"], "avi-6": ["avsec", "of"],
  "legal-1": ["law", "wne"], "legal-2": ["law", "wep"], "legal-3": ["law", "wo"], "legal-4": ["law", "wpo"], "legal-5": ["law", "wo"],
  "add-1": ["sports", "fpe"], "add-2": ["psychology", "plw"], "add-3": ["agri", "lf"], "add-4": ["planner", "bpa"], "add-5": ["lifescience", "lf"],
};

export type Career = (typeof list)[number] & { slug: string; route: RouteId; need: Need; traits: Trait[]; exams: string[] };

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const CAREERS: Career[] = list
  .map((c) => {
    const [route, traits, need] = TAGS[c.id];
    return { ...c, slug: slugify(c.title), route, need: need ?? ROUTES[route].need, traits: traits.split("") as Trait[], exams: ROUTES[route].exams as string[] };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

export const bySlug = (slug?: string) => CAREERS.find((c) => c.slug === slug);

export const FIELDS = [...new Set(CAREERS.map((c) => c.field))]
  .map((name) => ({ name, count: CAREERS.filter((c) => c.field === name).length }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
