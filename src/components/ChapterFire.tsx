import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import tandoorFire from "@/assets/tandoor-fire.jpg";

const ChapterFire = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      <div className="absolute inset-0">
        <img
          src={tandoorFire}
          alt=""
          className="w-full h-full object-cover opacity-15"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/60 to-void" />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/50 to-void" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter I
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.9] mb-12"
        >
          The
          <br />
          <span className="text-gradient-gold italic">Fire</span>
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: "80px" } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-px bg-primary mb-12"
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="font-body text-sm md:text-base text-foreground/50 leading-relaxed">
              At Malmatta 2115, Khori Galli, Silver Jubilee Road — near the old Big Bazaar 
              in Latur — a fire was lit that would never go out. What began as a modest 
              kitchen with a single tandoor has become the city's most legendary dining 
              destination — rated 4.1 stars with over 11,200 deliveries served to guests 
              who return, generation after generation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <p className="font-body text-sm md:text-base text-foreground/50 leading-relaxed">
              Garam Masala isn't just a restaurant — it's Latur's culinary identity. 
              From the first tandoor flame at noon to the last plate served at midnight, 
              it stands as proof that fire, patience, and an obsession with flavor 
              can transform a small-town kitchen into something legendary.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 flex flex-wrap gap-12 md:gap-20"
        >
          {[
            { value: "11.2K+", label: "Deliveries" },
            { value: "4.1", label: "Stars" },
            { value: "₹200", label: "For Two" },
            { value: "12:30–12", label: "PM to AM" },
          ].map((s, i) => (
            <div key={s.label}>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="font-display text-3xl md:text-5xl font-light text-gradient-gold"
              >
                {s.value}
              </motion.p>
              <p className="font-heading text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-2">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ChapterFire;
