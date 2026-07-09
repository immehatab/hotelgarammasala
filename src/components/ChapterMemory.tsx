import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reviews = [
  {
    text: "Mutton biryani unmatched in Latur. I've tried every restaurant in the city — nothing comes close to Garam Masala.",
    author: "Rajesh Mudikar",
    context: "Zomato · 5★",
    platform: "Zomato",
  },
  {
    text: "Finger licking delicious. The tandoori chicken is smoky, tender, and unforgettable. This place is a Latur institution.",
    author: "Ganj Golai Regular",
    context: "Zomato · 5★",
    platform: "Zomato",
  },
  {
    text: "Fresh food, good quality, and quick delivery every single time. The mutton raan biryani is worth every rupee.",
    author: "Mulla Chandsab",
    context: "Swiggy · Verified Order",
    platform: "Swiggy",
  },
  {
    text: "Ordered the Friday Mandi with Kesar-Pista-Badam and it blew my mind. Feels like a five-star meal for half the price.",
    author: "Priyanka Deshmukh",
    context: "Swiggy · Verified Order",
    platform: "Swiggy",
  },
  {
    text: "Butter chicken and garlic naan — the perfect Latur comfort meal. My family has been coming here for over a decade.",
    author: "Ashish Kulkarni",
    context: "Zomato · 4★",
    platform: "Zomato",
  },
  {
    text: "Consistent quality, generous portions, packaging always intact. One of the very few Latur restaurants I trust for delivery.",
    author: "Sneha Patil",
    context: "Swiggy · Verified Order",
    platform: "Swiggy",
  },
];

const StarRow = () => (
  <span className="inline-flex gap-0.5 text-primary/80 text-[10px] leading-none">
    {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
  </span>
);

const ChapterMemory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsla(43,72%,47%,0.03) 0%, transparent 60%)" }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter IV
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-6"
        >
          The Crowd
          <br />
          <span className="text-gradient-gold italic">Memory</span>
        </motion.h2>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-6 md:gap-10 mb-16 pb-10 border-b border-border/20"
        >
          <div>
            <p className="font-heading text-[9px] tracking-[0.4em] uppercase text-primary/40 mb-2">Zomato</p>
            <div className="flex items-baseline gap-3">
              <p className="font-display text-3xl md:text-4xl font-light text-gradient-gold">4.0</p>
              <p className="font-body text-xs text-foreground/40">11.6K ratings</p>
            </div>
          </div>
          <div className="w-px h-12 bg-border/30 hidden sm:block" />
          <div>
            <p className="font-heading text-[9px] tracking-[0.4em] uppercase text-primary/40 mb-2">Swiggy</p>
            <div className="flex items-baseline gap-3">
              <p className="font-display text-3xl md:text-4xl font-light text-gradient-gold">4.2</p>
              <p className="font-body text-xs text-foreground/40">Verified orders</p>
            </div>
          </div>
          <div className="w-px h-12 bg-border/30 hidden sm:block" />
          <div>
            <p className="font-heading text-[9px] tracking-[0.4em] uppercase text-primary/40 mb-2">Restaurant Guru</p>
            <div className="flex items-baseline gap-3">
              <p className="font-display text-3xl md:text-4xl font-light text-gradient-gold">#39</p>
              <p className="font-body text-xs text-foreground/40">of 701 in Latur</p>
            </div>
          </div>
        </motion.div>

        {/* Review grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {reviews.map((r, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className="group relative border border-border/20 bg-background/40 backdrop-blur-sm p-6 md:p-8 hover:border-primary/30 transition-all duration-500"
            >
              {/* Platform badge */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-heading text-[9px] tracking-[0.3em] uppercase text-primary/50">
                  {r.platform}
                </span>
                <StarRow />
              </div>

              {/* Quote mark */}
              <span className="absolute top-4 right-6 font-display text-6xl text-primary/10 leading-none select-none">
                "
              </span>

              <p className="font-display text-lg md:text-xl font-light italic leading-relaxed text-foreground/75 mb-6">
                {r.text}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-border/10">
                <div className="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center font-heading text-[10px] text-primary/60">
                  {r.author.charAt(0)}
                </div>
                <div>
                  <p className="font-heading text-[10px] tracking-[0.2em] uppercase text-foreground/60">
                    {r.author}
                  </p>
                  <p className="font-body text-[9px] text-foreground/30 mt-0.5">
                    {r.context}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA to platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-foreground/30 mb-4">
            Read More Reviews
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.zomato.com/latur/hotel-garam-masala-1-latur-locality/reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border/30 px-6 py-3 font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-primary hover:border-primary/40 transition-all duration-500"
            >
              On Zomato
            </a>
            <a
              href="https://www.swiggy.com/city/latur/hotel-garam-masala-khori-galli-khori-galii-rest666372"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border/30 px-6 py-3 font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-primary hover:border-primary/40 transition-all duration-500"
            >
              On Swiggy
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChapterMemory;
