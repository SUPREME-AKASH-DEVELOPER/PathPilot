import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { usePlan } from "@/lib/plan";
import Logo from "./Logo";

const LINKS = [["/quiz", "Quiz"], ["/careers", "Careers"], ["/parents", "Parents"], ["/ask", "Ask a person"], ["/chat", "Ask the AI"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { saved } = usePlan();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  const plan = (
    <NavLink to="/plan" className="btn min-h-[2.75rem] bg-stone px-4 text-night hover:bg-white">
      My plan{saved.length > 0 && <span className="rounded-full bg-night px-2 text-sm leading-6 text-white">{saved.length}<span className="sr-only"> saved</span></span>}
    </NavLink>
  );
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-[#1e1c22]/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center gap-2 text-xl font-extrabold tracking-tight"><Logo /><span className="pt-1">PathPilot</span></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([to, name]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-11 items-center rounded-lg px-3 pt-0.5 font-semibold transition-colors ${isActive ? "bg-sign text-white" : "hover:bg-mist"}`}>{name}</NavLink>
          ))}
          <span className="ml-2">{plan}</span>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <span className="hidden min-[360px]:block">{plan}</span>
          <button className="grid h-11 w-11 place-items-center rounded-lg hover:bg-mist" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-[#1e1c22] p-3 shadow-xl lg:hidden">
          {[...LINKS, ["/plan", "My plan"]].map(([to, name]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `block rounded-lg px-4 pb-2.5 pt-3 text-lg font-bold ${isActive ? "bg-sign text-white" : "hover:bg-mist"}`}>{name}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
