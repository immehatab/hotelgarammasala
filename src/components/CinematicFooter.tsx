import { motion } from "framer-motion";

const CinematicFooter = () => (
  <footer className="relative py-32 md:py-48 border-t border-border/10">
    {/* Ambient glow */}
    <div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
      style={{ background: "radial-gradient(ellipse, hsla(43,72%,47%,0.03) 0%, transparent 70%)" }}
    />

    <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10 text-center">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-gradient-gold mb-6"
      >
        GARAM MASALA
      </motion.h2>

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "60px" }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="h-px bg-primary/30 mx-auto mb-8"
      />

      <p className="font-body text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto mb-12">
        Silver Jubilee Road, Khori Galli, Near Big Bazaar
        <br />
        Latur, Maharashtra 413512
        <br />
        <span className="text-primary/40">11:00 AM — 11:00 PM · Every Day</span>
      </p>

      <div className="flex justify-center gap-8 mb-16">
        <a href="tel:+919999999999" className="font-heading text-[10px] tracking-[0.4em] uppercase text-foreground/30 hover:text-primary transition-colors duration-500">
          Call
        </a>
        <span className="text-border">·</span>
        <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="font-heading text-[10px] tracking-[0.4em] uppercase text-foreground/30 hover:text-primary transition-colors duration-500">
          WhatsApp
        </a>
        <span className="text-border">·</span>
        <a href="https://maps.google.com/?q=Hotel+Garam+Masala+Latur" target="_blank" rel="noopener noreferrer" className="font-heading text-[10px] tracking-[0.4em] uppercase text-foreground/30 hover:text-primary transition-colors duration-500">
          Directions
        </a>
      </div>

      <p className="font-body text-[9px] tracking-[0.2em] uppercase text-foreground/10">
        © {new Date().getFullYear()} · Where spices tell stories
      </p>
    </div>
  </footer>
);

export default CinematicFooter;
