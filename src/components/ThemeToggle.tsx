import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ThemeToggle = () => {
  const [isLight, setIsLight] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("gm-theme") === "light";
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.add("light");
      localStorage.setItem("gm-theme", "light");
    } else {
      root.classList.remove("light");
      localStorage.setItem("gm-theme", "dark");
    }
  }, [isLight]);

  return (
    <button
      onClick={() => setIsLight(!isLight)}
      className="relative w-10 h-5 rounded-full border border-border/40 bg-muted/50 transition-colors duration-500 flex items-center"
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
    >
      <motion.div
        animate={{ x: isLight ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="w-4 h-4 rounded-full bg-primary flex items-center justify-center"
      >
        <span className="text-[8px]">
          {isLight ? "☀" : "🌙"}
        </span>
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
