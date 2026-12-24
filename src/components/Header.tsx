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
    <NavLink to="/plan" className="btn min-h-[2.5rem] bg-stone px-4 text-ink hover:bg-[#ffc91f]">
      My plan{saved.length > 0 && <span className="rounded-full bg-ink px-2 text-sm leading-6 text-white">{saved.length}<span className="sr-only"> saved</span></span>}
    </NavLink>
  );
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight"><Logo /><span className="pt-1">PathPilot</span></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([to, name]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `rounded-lg px-3 pb-1.5 pt-2 font-semibold transition-colors ${isActive ? "bg-sign text-white" : "hover:bg-mist"}`}>{name}</NavLink>
          ))}
          <span className="ml-2">{plan}</span>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <span className="hidden min-[360px]:block">{plan}</span>
          <button className="grid h-11 w-11 place-items-center rounded-lg hover:bg-mist" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-white p-3 shadow-xl lg:hidden">
          {[...LINKS, ["/plan", "My plan"]].map(([to, name]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `block rounded-lg px-4 pb-2.5 pt-3 text-lg font-bold ${isActive ? "bg-sign text-white" : "hover:bg-mist"}`}>{name}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
