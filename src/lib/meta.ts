import { CAREERS, bySlug } from "@/data/careers";
import { ROUTES } from "@/data/routes";

export const SITE = "https://path-piolettt.vercel.app";
type Meta = { title: string; description: string };

const PAGES: Record<string, Meta> = {
  "/": { title: "PathPilot: career guidance for Indian students", description: `See which careers are open after 10th, 12th or a degree, and the exams and years each one takes. ${CAREERS.length} careers, a ten-question quiz, no sign-up.` },
  "/quiz": { title: "Career quiz for students | PathPilot", description: "Ten everyday questions, about three minutes. See six careers that fit your answers, why they fit, and which exams they need." },
  "/careers": { title: `${CAREERS.length} careers in India, with exams and routes | PathPilot`, description: "Search careers by field and by what you studied in 12th. Each one lists the entrance exams, the steps, the years and where to study." },
  "/parents": { title: "For parents: helping with career choices | PathPilot", description: "Short guides in English and Hindi on choosing a stream, new kinds of jobs, exam pressure and how to talk about it at home." },
  "/ask": { title: "Questions to ask someone in the job | PathPilot", description: "Get questions for someone who does the job you are thinking about, and a short message you can send them." },
  "/chat": { title: "Ask the PathPilot assistant", description: "Ask an AI assistant about exams, courses and careers in India. Check anything important on the official site." },
  "/plan": { title: "My plan | PathPilot", description: "Your saved careers, quiz result and notes, kept on this device." },
};

export function metaFor(path: string): Meta {
  const p = path.replace(/\/+$/, "") || "/";
  if (PAGES[p]) return PAGES[p];
  const c = p.startsWith("/careers/") && bySlug(p.slice(9));
  if (c) return { title: `How to become ${/^[AEIOU]/.test(c.title) ? "an" : "a"} ${c.title} in India | PathPilot`, description: `${ROUTES[c.route].steps.length} steps to becoming ${/^[AEIOU]/.test(c.title) ? "an" : "a"} ${c.title.replace(/^[A-Z](?=[a-z])/, (x) => x.toLowerCase())}: what to study, ${c.exams[0] === "None required" ? "no entrance exam needed" : `exams such as ${c.exams.slice(0, 2).join(" and ")}`}, where to study and who hires.` };
  return { title: "Page not found | PathPilot", description: "This road does not go anywhere." };
}

export const ALL_PATHS = [...Object.keys(PAGES), ...CAREERS.map((c) => `/careers/${c.slug}`)];
