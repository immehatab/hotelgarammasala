import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import kitchenScene from "@/assets/kitchen-scene.jpg";

const rituals = [
  {
    num: "01",
    title: "The Tandoor Awakens",
    desc: "Every day at 11 AM, the clay oven is fired. It breathes at 480°C — in those first seconds, the surface sears, juices lock, and smoke whispers flavor into every fiber.",
  },
  {
    num: "02",
    title: "The Marinade Sacrament",
    desc: "Every cut of meat rests for 24 hours in yoghurt, ground spices, and time. The masala doesn't coat — it becomes the flesh itself.",
  },
  {
    num: "03",
    title: "The Handi Tradition",
    desc: "Slow-cooked curries simmer in sealed handis for hours. Steam, saffron, and patience conspire in darkness until every spice surrenders its soul.",
  },
  {
    num: "04",
    title: "The Friday Mandi",
    desc: "Every Friday, the Arabian feast arrives — Kesar-Pista-Badam Mandi, fragrant with saffron, crushed almonds, and pistachios. A weekly ritual the city waits for.",
  },
];

const ChapterKitchen = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      {/* Background - static */}
      <div className="absolute inset-0">
        <img
          src={kitchenScene}
          alt=""
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/85 to-void" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/50 to-void" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter II
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-16"
        >
          The Kitchen
          <br />
          <span className="text-gradient-gold italic">Ritual</span>
        </motion.h2>

        <div className="space-y-0">
          {rituals.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              className="border-t border-border/20 py-8 md:py-10 grid md:grid-cols-[80px_200px_1fr] gap-4 md:gap-8 items-start group"
            >
              <p className="font-heading text-xs text-primary/30 tracking-widest">{r.num}</p>
              <h3 className="font-display text-2xl md:text-3xl font-light text-foreground/80 group-hover:text-primary transition-colors duration-500">
                {r.title}
              </h3>
              <p className="font-body text-sm text-foreground/35 leading-relaxed max-w-lg">
                {r.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChapterKitchen;
