import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import kitchenScene from "@/assets/kitchen-scene.jpg";

const rituals = [
  {
    num: "01",
    title: "The Marination",
    desc: "Every cut of meat rests for hours in a secret blend of 23 spices, yoghurt, and time. The masala doesn't coat — it becomes the flesh.",
  },
  {
    num: "02",
    title: "The Tandoor",
    desc: "Our clay oven breathes at 480°C. In those first seconds, the surface sears. The juices lock. The smoke whispers flavor into every fiber.",
  },
  {
    num: "03",
    title: "The Dum",
    desc: "Biryani is sealed with dough. The pot becomes a universe — steam, saffron, and time conspire in darkness until the rice absorbs memory.",
  },
  {
    num: "04",
    title: "The Presentation",
    desc: "A dish doesn't leave the kitchen until it tells a story. Every garnish, every drizzle of ghee, every placement — deliberate.",
  },
];

const ChapterKitchen = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section className="relative min-h-[200vh]" ref={ref}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={kitchenScene}
            alt="Kitchen scene"
            className="w-full h-full object-cover opacity-20"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-6xl">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 0.3, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
          >
            Chapter II
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-16"
          >
            The Kitchen
            <br />
            <span className="text-gradient-gold italic">Ritual</span>
          </motion.h2>

          {/* Ritual steps */}
          <div className="space-y-0">
            {rituals.map((r, i) => (
              <motion.div
                key={r.num}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.2 }}
                className="border-t border-border/30 py-8 md:py-10 grid md:grid-cols-[80px_200px_1fr] gap-4 md:gap-8 items-start group"
              >
                <p className="font-heading text-xs text-primary/40 tracking-widest">{r.num}</p>
                <h3 className="font-display text-2xl md:text-3xl font-light text-foreground/90 group-hover:text-primary transition-colors duration-500">
                  {r.title}
                </h3>
                <p className="font-body text-sm text-foreground/40 leading-relaxed max-w-lg">
                  {r.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChapterKitchen;
