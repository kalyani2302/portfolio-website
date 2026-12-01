import { useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { setMode as applyMode } from "./design-system/index.js";
import SiteNav from "./components/SiteNav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import WorkSegment from "./pages/WorkSegment.jsx";
import Project from "./pages/Project.jsx";
import AboutMe from "./pages/AboutMe.jsx";
import CV from "./pages/CV.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { FlamingoStory, STORY_PATH } from "./flamingo/index.js";

export default function App() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Modes exist only inside a Work segment (/work/textile…, /work/fashion…), taken from the URL.
  // Everywhere else the default background applies.
  const mode = pathname.match(/^\/work\/(textile|fashion)(\/|$)/)?.[1];
  useEffect(() => {
    if (mode) applyMode(mode);
    else document.documentElement.removeAttribute("data-theme");
  }, [mode]);

  // The design-system components render plain <a href> links; route site links ("/work",
  // "#section") client-side. Works with both the normal build and the #-routed share copy.
  const here = useRef(pathname);
  here.current = pathname;
  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a[href]");
      if (!a || a.target || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault();
        navigate(href);
      } else if (href.startsWith("#") && href.length > 1) {
        e.preventDefault();
        navigate(here.current + href);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  // New page → start at the top (or at the #anchor).
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* No Work landing page: the header's Work menu goes straight to a segment. */}
          <Route path="/work" element={<Navigate to="/work/textile" replace />} />
          <Route path="/work/:segment" element={<WorkSegment />} />
          <Route path="/work/:segment/:slug" element={<Project />} />
          <Route path="/about" element={<Navigate to="/about/me" replace />} />
          <Route path="/about/me" element={<AboutMe />} />
          <Route path="/about/cv" element={<CV />} />
          <Route path="/contact" element={<Contact />} />
          <Route path={STORY_PATH} element={<FlamingoStory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
