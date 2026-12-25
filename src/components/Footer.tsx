import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="paper p-black mt-24 pb-10 text-white">
      {/* The road's centre line */}
      <div aria-hidden="true" className="h-14 bg-[repeating-linear-gradient(90deg,#f7ecdc_0_44px,transparent_44px_88px)] bg-[length:100%_5px] bg-center bg-no-repeat" />
      <div className="wrap grid gap-8 pt-4 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-xl font-extrabold"><Logo />PathPilot</p>
          <p className="mt-3 max-w-sm text-[#cfc7d0]">Exam rules, fees and seats change every year. Before you decide anything, check the official website of the exam or college.</p>
        </div>
        <ul className="font-semibold">
          {[["/quiz", "Take the quiz"], ["/careers", "All careers"], ["/plan", "My plan"]].map(([to, n]) => <li key={to}><Link className="inline-flex min-h-11 items-center hover:text-stone" to={to}>{n}</Link></li>)}
        </ul>
        <ul className="font-semibold">
          {[["/parents", "For parents"], ["/ask", "Ask a person"], ["/chat", "Ask the AI"]].map(([to, n]) => <li key={to}><Link className="inline-flex min-h-11 items-center hover:text-stone" to={to}>{n}</Link></li>)}
        </ul>
      </div>
      <p className="wrap mt-10 text-[0.95rem] text-[#cfc7d0]">Made by <a className="font-bold text-white underline underline-offset-4 hover:text-stone" href="https://akash-portfolio-ashy.vercel.app/">Akash Lakhwan</a>. The code is on <a className="font-bold text-white underline underline-offset-4 hover:text-stone" href="https://github.com/SUPREME-AKASH-DEVELOPER/PathPilot">GitHub</a>.</p>
    </footer>
  );
}
