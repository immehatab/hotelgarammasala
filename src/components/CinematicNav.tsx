import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "The Fire", chapter: 1 },
  { label: "The Kitchen", chapter: 2 },
  { label: "The Feast", chapter: 3 },
  { label: "The Memory", chapter: 4 },
  { label: "The Visit", chapter: 5 },
];

const CinematicNav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
      const sections = document.querySelectorAll("section");
      const scrollPos = window.scrollY + window.innerHeight / 2;
      sections.forEach((section, i) => {
        if (scrollPos >= section.offsetTop) {
          setActiveChapter(i);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToChapter = (index: number) => {
    const sections = document.querySelectorAll("section");
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <>
      {/* Minimal nav trigger */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 1 : 0 }}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      >
        <div className="container mx-auto px-6 py-6 flex items-center justify-between pointer-events-auto">
          <motion.a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="font-display text-sm tracking-[0.3em] uppercase text-primary/60 hover:text-primary transition-colors"
          >
            GM
          </motion.a>

          <div className="flex items-center gap-5">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="flex flex-col gap-1.5 items-end group"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 6, width: 24 } : { rotate: 0, y: 0, width: 24 }}
                className="block h-px bg-primary/60 group-hover:bg-primary transition-colors"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block h-px w-4 bg-primary/40"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6, width: 24 } : { rotate: 0, y: 0, width: 16 }}
                className="block h-px bg-primary/60 group-hover:bg-primary transition-colors"
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Full screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl flex items-center justify-center"
          >
            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.3, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-12"
              >
                Navigation
              </motion.p>

              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  onClick={() => scrollToChapter(i + 1)}
                  className={`block w-full py-4 font-display text-3xl sm:text-4xl md:text-5xl font-light transition-colors duration-500 ${
                    activeChapter === i + 1 ? "text-primary" : "text-foreground/30 hover:text-foreground/70"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12 flex justify-center gap-8"
              >
                <a href="tel:+919421381614" className="font-body text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider">
                  CALL
                </a>
                <a href="https://wa.me/919421381614" className="font-body text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider">
                  WHATSAPP
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chapter indicator - right side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 1 : 0 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-3"
      >
        {navItems.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToChapter(i + 1)}
            className="group flex items-center gap-2 justify-end"
          >
            <span className="font-heading text-[8px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity text-primary/60">
              {navItems[i].label}
            </span>
            <span
              className={`block transition-all duration-500 ${
                activeChapter === i + 1
                  ? "w-8 h-px bg-primary"
                  : "w-3 h-px bg-foreground/15 group-hover:bg-foreground/30"
              }`}
            />
          </button>
        ))}
      </motion.div>
    </>
  );
};

export default CinematicNav;
