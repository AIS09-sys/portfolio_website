
import { useEffect, useState } from "react";
import "./App.css";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import { Footer } from "./components/Shared.jsx";

const LOADING_SECONDS = 12 *60 *60;

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });

  const [active, setActive] = useState("home");
  const [loading, setLoading] = useState(true);

  // Apply and save theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  // Track active section
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [loading]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <>
      <div className="blobs" aria-hidden="true">
        <span className="blob b1"></span>
        <span className="blob b2"></span>
        <span className="blob b3"></span>
      </div>

      {loading ? (
        <Loader
          seconds={LOADING_SECONDS}
          onDone={() => setLoading(false)}
        />
      ) : (
        <div className="site">
          <Navbar
            theme={theme}
            toggleTheme={toggleTheme}
            active={active}
          />

          <main>
            <Home />
            <About />
            <Skills theme={theme} />
            <Projects />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
