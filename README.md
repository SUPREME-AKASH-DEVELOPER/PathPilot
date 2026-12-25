# PathPilot

Career guidance for students in India. Pick where you are now (after 10th, 12th or a degree) and see which careers are open, which exams they need and how many years they take.

**Live:** https://path-piolettt.vercel.app

![PathPilot home page: a night highway cut from paper, with three purple road signs reading After 10th, After 12th and After a degree](public/og.jpg)

## What it does

- **Quiz:** ten questions about everyday things, such as what you do when the Wi-Fi dies. It suggests six careers and says which answers led to each one. The same answers always give the same result.
- **114 careers:** each has its own page with the road from Class 11 to the first job, the exams, places to study and who hires.
- **For parents:** short guides in English and Hindi.
- **Ask a person:** eight questions for someone who does the job, and a first message to send them.
- **Ask the AI:** a chat for follow-up questions.
- **My plan:** saved careers side by side, the quiz result and notes. It stays in the browser, so there is no account, and it prints.

## How matching works

Every quiz answer adds points to a few traits, such as fixing things or looking after people. Each career lists the traits it asks for, and [`match.ts`](src/lib/match.ts) ranks careers by how well the two line up. There is no AI in this step and no randomness, so every suggestion can be explained. The tests check that every career can be reached and that every suggestion comes with a reason.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm test
npm run build    # builds, then writes real HTML for all 121 pages
```

The chat needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Everything else works without them.

## Where things live

| To change | Edit |
|:--|:--|
| Careers | `src/data/careers.ts` |
| Exams and steps for each route | `src/data/routes.ts` |
| Quiz questions and their points | `src/data/quiz.ts` |
| Parent guides | `src/data/parents.ts` |
| Page titles and descriptions | `src/lib/meta.ts` |
| Chat function | `supabase/functions/chat` |

## Good to know

Pay ranges are rough estimates and are labelled that way on the site. Exam rules, fees and seats change every year, so confirm them on the official website before deciding anything.

Built with React, TypeScript, Vite, Tailwind CSS and Supabase.
