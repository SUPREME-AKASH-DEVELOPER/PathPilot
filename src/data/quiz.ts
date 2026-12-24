import type { Need } from "./routes";
import type { Trait } from "./careers";

export const STAGES = [
  { id: "10", name: "After 10th", hi: "दसवीं के बाद", ask: "What are you leaning towards?" },
  { id: "12", name: "After 12th", hi: "बारहवीं के बाद", ask: "What did you study?" },
  { id: "grad", name: "After a degree", hi: "डिग्री के बाद", ask: "What did you study in 12th?" },
] as const;
export type StageId = (typeof STAGES)[number]["id"];

export const SUBJECTS = [
  { id: "maths", name: "Physics & Maths", hi: "भौतिकी और गणित", meets: ["maths", "science", "any"] },
  { id: "biology", name: "Biology", hi: "जीव विज्ञान", meets: ["biology", "science", "any"] },
  { id: "commerce", name: "Commerce", hi: "वाणिज्य", meets: ["any"] },
  { id: "arts", name: "Arts", hi: "कला", meets: ["any"] },
] as const satisfies readonly { id: string; name: string; hi: string; meets: Need[] }[];
export type SubjectId = (typeof SUBJECTS)[number]["id"];

export const isOpen = (need: Need, subject?: SubjectId | null) => !subject || (SUBJECTS.find((s) => s.id === subject)!.meets as readonly Need[]).includes(need);

export const NEED_TEXT: Record<Need, string> = {
  maths: "Physics and Maths in 11th and 12th",
  biology: "Biology in 11th and 12th",
  science: "Science in 11th and 12th",
  any: "Any stream",
};

type Option = { text: string; short: string; traits: Partial<Record<Trait, number>> };
export type Question = { ask: string; options: Option[] };
const o = (text: string, short: string, traits: Option["traits"]): Option => ({ text, short, traits });

// Ordinary situations, not "which career do you like?". Every trait appears at least four times.
export const QUESTIONS: Question[] = [
  { ask: "The Wi-Fi dies the night before a deadline. What do you do?", options: [
    o("Open the router page and find the fault", "fixing the Wi-Fi yourself", { b: 3, n: 1 }),
    o("Ring the company and stay on until they fix it", "getting the company to fix it", { e: 2, p: 1 }),
    o("Follow the help sheet, one line at a time", "following the help sheet", { o: 3 }),
    o("Go to a friend's place and work there", "heading to a friend's place", { f: 2, p: 2 }) ] },
  { ask: "It is your school's annual day. Which job do you take?", options: [
    o("Stage, posters and lights", "doing the stage and posters", { a: 3, b: 1 }),
    o("Hosting, or writing the script", "writing and hosting", { w: 3, e: 1 }),
    o("Budget, and who has paid", "keeping the budget", { n: 2, o: 2 }),
    o("Running around making sure it all happens", "running the show on the day", { e: 2, f: 2 }) ] },
  { ask: "Which video would you watch to the end?", options: [
    o("How a bridge is put together", "how a bridge is built", { b: 3, f: 1 }),
    o("What sleep does to your brain", "what sleep does to a brain", { l: 3, p: 1 }),
    o("How a small shop became a big brand", "how a shop became a brand", { e: 3, n: 1 }),
    o("How a film scene was shot", "how a scene was shot", { a: 3, w: 1 }) ] },
  { ask: "A friend is upset and comes to you. What are you best at?", options: [
    o("Listening until they feel lighter", "listening to a friend", { p: 3 }),
    o("Making a plan with them", "making a plan with them", { o: 2, e: 2 }),
    o("Finding the right words", "finding the right words", { w: 3, p: 1 }),
    o("Getting them out for a walk or a game", "getting them outside", { f: 3, p: 1 }) ] },
  { ask: "You get a free Saturday and no phone. Where are you?", options: [
    o("Taking something apart to see how it works", "taking things apart", { b: 3 }),
    o("Out: cricket, cycling or a trek", "being outdoors", { f: 3 }),
    o("With a sketchbook, a camera or an instrument", "drawing, shooting or playing music", { a: 3 }),
    o("With a book", "reading", { w: 3 }) ] },
  { ask: "Which marks would make you proudest?", options: [
    o("Maths", "Maths", { n: 3, b: 1 }),
    o("Biology", "Biology", { l: 3, o: 1 }),
    o("A language, or History", "languages and History", { w: 3 }),
    o("Accounts or Economics", "Accounts and Economics", { n: 2, e: 1, o: 1 }) ] },
  { ask: "Something at a shop's billing counter looks wrong. You…", options: [
    o("Add it up in your head and see where", "adding it up in your head", { n: 3 }),
    o("Check it line by line against the items", "checking it line by line", { o: 3 }),
    o("Speak up and get it corrected", "speaking up", { e: 2, w: 1 }),
    o("Feel bad for the cashier and ask gently", "being kind about it", { p: 3 }) ] },
  { ask: "Pick a day at work.", options: [
    o("In a lab or a ward, finding out what is wrong", "a day in a lab or ward", { l: 3, o: 1 }),
    o("On a site, a field or the road", "a day on site", { f: 3, b: 1 }),
    o("With a team that wants a decision from you", "a day leading a team", { e: 3, p: 1 }),
    o("Alone with a hard problem", "a day alone with a hard problem", { n: 2, b: 2 }) ] },
  { ask: "A stray dog near your house is limping. What do you think first?", options: [
    o("What is wrong with its leg?", "working out what hurt the dog", { l: 3 }),
    o("Who can I call? Let me organise this", "organising help for the dog", { e: 2, o: 1 }),
    o("Poor thing. I will sit with it", "sitting with the dog", { p: 2, l: 1 }),
    o("More people should know. I will post about it", "telling people about it", { w: 2, a: 2 }) ] },
  { ask: "What would you rather be known for?", options: [
    o("It works because of you", "making things work", { b: 3, o: 1 }),
    o("It is beautiful because of you", "making things beautiful", { a: 3 }),
    o("Someone is better because of you", "making someone better", { p: 3, l: 1 }),
    o("It is right because of you", "getting it right", { o: 3, n: 1 }) ] },
];
