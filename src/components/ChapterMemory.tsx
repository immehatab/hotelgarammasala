import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reviews = [
  {
    text: "Finger licking delicious. The flavors here are unmatched — every dish is a celebration on a plate.",
    author: "Ganj Golai Regular",
    context: "Loyal customer",
  },
  {
    text: "Fresh food, good quality. You can taste the difference in every bite. This is what real cooking feels like.",
    author: "Mulla Chandsab",
    context: "Verified review",
  },
  {
    text: "Mutton biryani unmatched in Latur. I've tried every restaurant in the city — nothing comes close to Garam Masala.",
    author: "Rajesh Mudikar",
    context: "Biryani connoisseur",
  },
  {
    text: "My family's go-to for every celebration. Birthdays, anniversaries, exam results — every memory tastes like their butter chicken.",
    author: "Regular guest",
    context: "One of 11,200+ orders served",
  },
];

const ChapterMemory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsla(43,72%,47%,0.03) 0%, transparent 60%)" }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter IV
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-20"
        >
          The Crowd
          <br />
          <span className="text-gradient-gold italic">Memory</span>
        </motion.h2>

        {/* Cinematic quotes */}
        <div className="space-y-24 md:space-y-32">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 + i * 0.2 }}
              className={`max-w-3xl ${i % 2 === 1 ? "md:ml-auto" : ""}`}
            >
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-light italic leading-snug text-foreground/70 mb-8">
                "{r.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-primary/30" />
                <div>
                  <p className="font-heading text-xs tracking-[0.2em] uppercase text-primary/60">
                    {r.author}
                  </p>
                  <p className="font-body text-[10px] text-muted-foreground mt-1">
                    {r.context}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChapterMemory;
