import { motion } from "framer-motion";
import { ChefHat, CalendarDays, ShoppingBag } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const FloatingSpice = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    className={`absolute text-primary/30 text-4xl md:text-6xl select-none pointer-events-none ${className}`}
    animate={{ y: [-20, 20, -20], rotate: [0, 10, -10, 0] }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
  >
    ✦
  </motion.div>
);

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Indian cuisine spread with tandoor"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
      </div>

      {/* Floating elements */}
      <FloatingSpice className="top-[20%] left-[10%]" delay={0} />
      <FloatingSpice className="top-[30%] right-[15%]" delay={1.5} />
      <FloatingSpice className="bottom-[30%] left-[20%]" delay={3} />
      <FloatingSpice className="top-[15%] right-[30%]" delay={2} />

      {/* Content */}
      <div className="relative z-10 container mx-auto text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4"
        >
          Hotel Garam Masala • Latur
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          Where Spices
          <br />
          <span className="text-gradient-gold">Tell Stories</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-foreground/60 font-body text-base md:text-lg max-w-xl mx-auto mb-10"
        >
          Authentic Mughlai, Tandoor & Biryani crafted with passion, served with love. A royal dining experience in the heart of Latur.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#menu"
            className="flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground tracking-wide uppercase hover:scale-105 transition-transform shadow-luxury"
          >
            <ChefHat className="h-4 w-4" />
            View Menu
          </a>
          <a
            href="#booking"
            className="flex items-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-foreground tracking-wide uppercase hover:scale-105 transition-transform border-gold-subtle"
          >
            <CalendarDays className="h-4 w-4" />
            Book Table
          </a>
          <a
            href="tel:+919999999999"
            className="flex items-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-foreground tracking-wide uppercase hover:scale-105 transition-transform border-gold-subtle"
          >
            <ShoppingBag className="h-4 w-4" />
            Order Now
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
