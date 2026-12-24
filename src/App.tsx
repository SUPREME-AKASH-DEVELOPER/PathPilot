import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE, metaFor } from "@/lib/meta";
import Home from "@/pages/Home";
import Quiz from "@/pages/Quiz";
import Careers from "@/pages/Careers";
import CareerPage from "@/pages/CareerPage";
import Parents from "@/pages/Parents";
import Ask from "@/pages/Ask";
import Chat from "@/pages/Chat";
import MyPlan from "@/pages/MyPlan";
import NotFound from "@/pages/NotFound";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description } = metaFor(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + pathname);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-stone focus:px-4 focus:py-2 focus:font-bold">Skip to the page</a>
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[70vh] focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<CareerPage />} />
          <Route path="/parents" element={<Parents />} />
          <Route path="/ask" element={<Ask />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/plan" element={<MyPlan />} />
          {/* Addresses from the first version */}
          <Route path="/library" element={<Navigate to="/careers" replace />} />
          <Route path="/parent" element={<Navigate to="/parents" replace />} />
          <Route path="/mentors/*" element={<Navigate to="/ask" replace />} />
          {["/login", "/signup", "/profile"].map((p) => <Route key={p} path={p} element={<Navigate to="/plan" replace />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
