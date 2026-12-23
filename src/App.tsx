import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { motion, useReducedMotion } from "framer-motion";
import { ProfileCard } from "./components/ProfileCard";
import { ThemeToggle } from "./components/ThemeToggle";
import { PROFILE } from "./data/profile";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const preloadLight = new Image();
    preloadLight.src = PROFILE.portraitLightSrc;
    const preloadDark = new Image();
    preloadDark.src = PROFILE.portraitDarkSrc;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#07080b" : "#f6f6f6");
    try {
      localStorage.setItem("profile-card-theme", theme);
    } catch {
      // Theme toggle works even when localStorage is unavailable.
    }
  }, [theme]);

  return (
    <>
      <main className="page-shell">
        <div className="ambient-layer" aria-hidden="true">
          <div className="ambient-orb ambient-orb--one" />
          <div className="ambient-orb ambient-orb--two" />
        </div>

        <header className="page-header">
          <ThemeToggle
            theme={theme}
            onToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          />
        </header>

        <motion.div
          className="profile-frame"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <ProfileCard theme={theme} />
        </motion.div>
      </main>
      <Analytics />
    </>
  );
}

export default App;
