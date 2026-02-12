import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ChapterNight = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter V
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-16"
        >
          The Night
          <br />
          <span className="text-gradient-gold italic">Visit</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-12"
          >
            {/* Address */}
            <div>
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary/40 mb-3">
                Location
              </p>
              <p className="font-display text-xl md:text-2xl font-light text-foreground/80 leading-relaxed">
                Silver Jubilee Road, Khori Galli
                <br />
                Near Big Bazaar
                <br />
                Latur, Maharashtra 413512
              </p>
              <p className="font-body text-xs text-muted-foreground mt-3">
                0.78 km from Latur Railway Station
              </p>
            </div>

            {/* Hours */}
            <div>
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary/40 mb-3">
                Hours
              </p>
              <p className="font-display text-xl md:text-2xl font-light text-foreground/80">
                11:00 AM — 11:00 PM
              </p>
              <p className="font-body text-xs text-muted-foreground mt-2">
                Every day of the week
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <a
                href="tel:+919999999999"
                className="inline-flex items-center gap-4 group"
              >
                <span className="w-12 h-12 border border-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                  <span className="font-heading text-xs text-primary">☎</span>
                </span>
                <span className="font-body text-sm text-foreground/60 group-hover:text-primary transition-colors duration-500">
                  Call for Reservations
                </span>
              </a>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 group"
              >
                <span className="w-12 h-12 border border-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                  <span className="font-heading text-xs text-primary">✉</span>
                </span>
                <span className="font-body text-sm text-foreground/60 group-hover:text-primary transition-colors duration-500">
                  WhatsApp Booking
                </span>
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-auto md:h-full min-h-[400px] overflow-hidden border border-border/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.2!2d76.5567!3d18.3968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf83728adef39b%3A0x41e04b11aeb7e6e2!2sLatur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.4)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Garam Masala location"
              />
            </div>
            {/* Gold border overlay */}
            <div className="absolute inset-0 border border-primary/10 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChapterNight;
