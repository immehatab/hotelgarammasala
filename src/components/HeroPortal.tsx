import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import tandoorFire from "@/assets/tandoor-fire.jpg";

const HeroPortal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative min-h-[150vh]" ref={ref}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Deep background */}
        <div className="absolute inset-0">
          <img
            src={tandoorFire}
            alt=""
            className="w-full h-full object-cover opacity-10"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/70 to-void" />
          <div className="absolute inset-0 bg-gradient-to-r from-void via-transparent to-void" />
        </div>

        {/* Central glow */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, hsla(15,90%,40%,0.06) 0%, transparent 60%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] font-light tracking-wider leading-[0.85]">
              <span className="text-gradient-gold">GARAM</span>
            </h1>
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] font-light tracking-[0.3em] leading-[0.85]">
              <span className="text-gradient-gold">MASALA</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "120px" } : {}}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-8 mb-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.4 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="font-heading text-[10px] sm:text-xs tracking-[0.5em] uppercase text-muted-foreground"
          >
            Silver Jubilee Road · Latur · Since the first fire
          </motion.p>

          {/* Order buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://www.zomato.com/latur/hotel-garam-masala-1-latur-locality/order"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary/40 bg-primary/5 px-8 py-3.5 font-heading text-[10px] tracking-[0.4em] uppercase text-primary hover:bg-primary/15 hover:border-primary/60 transition-all duration-500 glow-gold"
            >
              Order on Zomato
            </a>
            <a
              href="https://www.swiggy.com/city/latur/hotel-garam-masala-khori-galli-khori-galii-rest666372"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border/30 px-8 py-3.5 font-heading text-[10px] tracking-[0.4em] uppercase text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-500"
            >
              Order on Swiggy
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-10"
          >
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary/40 animate-pulse">
              Scroll to enter
            </p>
          </motion.div>
        </div>

        {/* Corner marks */}
        <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-primary/8" />
        <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-primary/8" />
        <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-primary/8" />
        <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-primary/8" />
      </div>
    </section>
  );
};

export default HeroPortal;
