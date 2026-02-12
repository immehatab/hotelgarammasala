import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import tandoorFire from "@/assets/tandoor-fire.jpg";

const HeroPortal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative h-[250vh]" ref={ref}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Deep background with parallax */}
        <div className="absolute inset-0">
          <motion.img
            src={tandoorFire}
            alt=""
            className="w-full h-full object-cover"
            style={{ opacity: 0.15 }}
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        </div>

        {/* Central glow */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, hsla(15,90%,40%,0.08) 0%, transparent 60%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[12rem] font-light tracking-wider leading-[0.85]">
              <span className="text-gradient-gold">GARAM</span>
            </h1>
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[12rem] font-light tracking-[0.3em] leading-[0.85]">
              <span className="text-gradient-gold">MASALA</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "120px" } : {}}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-8 mb-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.4 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
            className="font-heading text-[10px] sm:text-xs tracking-[0.5em] uppercase text-muted-foreground"
          >
            Silver Jubilee Road · Latur · Since the first fire
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-16"
          >
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary/40 animate-pulse">
              Scroll to enter
            </p>
          </motion.div>
        </div>

        {/* Corner marks */}
        <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-primary/10" />
        <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-primary/10" />
        <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-primary/10" />
        <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-primary/10" />
      </div>
    </section>
  );
};

export default HeroPortal;
