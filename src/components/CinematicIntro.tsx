import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CinematicIntro = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState(0);

  const advance = useCallback(() => {
    setPhase((p) => p + 1);
  }, []);

  useEffect(() => {
    const timers = [
      setTimeout(() => advance(), 800),    // 1: ember appears
      setTimeout(() => advance(), 2200),   // 2: sparks fly
      setTimeout(() => advance(), 3500),   // 3: heat distortion + logo
      setTimeout(() => advance(), 5500),   // 4: tagline
      setTimeout(() => advance(), 7000),   // 5: fade out
      setTimeout(() => onComplete(), 8000), // done
    ];
    return () => timers.forEach(clearTimeout);
  }, [advance, onComplete]);

  return (
    <AnimatePresence>
      {phase < 5 && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[100] bg-void flex items-center justify-center overflow-hidden"
        >
          {/* Ember */}
          {phase >= 1 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute"
            >
              <div className="w-3 h-3 rounded-full bg-ember glow-ember" style={{
                animation: "ember-glow 1.5s ease-in-out infinite"
              }} />
            </motion.div>
          )}

          {/* Sparks */}
          {phase >= 2 && (
            <>
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: (Math.random() - 0.5) * 400,
                    y: (Math.random() - 0.5) * 400,
                    opacity: 0,
                    scale: 0,
                  }}
                  transition={{ duration: 1 + Math.random(), delay: Math.random() * 0.3 }}
                  className="absolute w-1 h-1 rounded-full"
                  style={{ background: `hsl(${25 + Math.random() * 20}, 90%, ${50 + Math.random() * 20}%)` }}
                />
              ))}
            </>
          )}

          {/* Radial glow */}
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute w-[600px] h-[600px] rounded-full"
              style={{
                background: "radial-gradient(circle, hsla(15, 90%, 40%, 0.3) 0%, transparent 70%)",
              }}
            />
          )}

          {/* Logo text */}
          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute text-center z-10"
            >
              <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-wider text-gradient-gold">
                GARAM
              </h1>
              <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.5em] text-gradient-gold">
                MASALA
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6"
              />
            </motion.div>
          )}

          {/* Tagline */}
          {phase >= 4 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1 }}
              className="absolute bottom-[20%] font-heading text-xs sm:text-sm tracking-[0.5em] uppercase text-muted-foreground"
            >
              Latur, Maharashtra
            </motion.p>
          )}

          {/* Film grain overlay */}
          <div className="absolute inset-0 noise-overlay pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicIntro;
