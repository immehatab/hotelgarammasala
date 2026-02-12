import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { toast } from "sonner";

const ChapterNight = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    note: "",
  });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      toast.error("Please fill all required fields");
      return;
    }
    const text = `🔥 *GARAM MASALA — Table Reservation*\n\n👤 Name: ${form.name}\n📞 Phone: ${form.phone}\n📅 Date: ${form.date}\n🕐 Time: ${form.time}\n👥 Guests: ${form.guests}\n📝 Note: ${form.note || "None"}`;
    const url = `https://wa.me/919421381614?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    toast.success("Redirecting to WhatsApp for confirmation");
  };

  const inputClass =
    "w-full bg-void border border-border/30 px-4 py-3.5 text-foreground/80 placeholder:text-foreground/20 outline-none focus:border-primary/40 transition-colors font-body text-sm";

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-void via-background to-void" />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsla(43,72%,47%,0.02) 0%, transparent 60%)" }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter V
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-16"
        >
          The Night
          <br />
          <span className="text-gradient-gold italic">Visit</span>
        </motion.h2>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24">
          {/* Left: Info + Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-10"
          >
            <div>
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary/30 mb-3">
                Location
              </p>
              <p className="font-display text-xl md:text-2xl font-light text-foreground/70 leading-relaxed">
                Malmatta 2115, Khori Galli
                <br />
                Silver Jubilee Road, Near Big Bazaar
                <br />
                Latur, Maharashtra 413512
              </p>
              <p className="font-body text-xs text-foreground/25 mt-3">
                Near Latur Railway Station
              </p>
            </div>

            <div>
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary/30 mb-3">
                Hours
              </p>
              <p className="font-display text-xl md:text-2xl font-light text-foreground/70">
                12:30 PM — 12:00 AM
              </p>
              <p className="font-body text-xs text-foreground/25 mt-2">
                Every day · 7 days a week
              </p>
            </div>

            <div>
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary/30 mb-3">
                Contact
              </p>
              <p className="font-body text-sm text-foreground/50">
                +91 94213 81614
              </p>
              <p className="font-body text-sm text-foreground/50">
                +91 99230 26700
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+919421381614"
                className="flex-1 min-w-[80px] border border-border/20 py-3.5 text-center font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-500"
              >
                Call
              </a>
              <a
                href="https://wa.me/919421381614"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[80px] border border-border/20 py-3.5 text-center font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-500"
              >
                WhatsApp
              </a>
              <a
                href="https://www.zomato.com/latur/hotel-garam-masala-1-latur-locality/order"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[80px] border border-border/20 py-3.5 text-center font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-500"
              >
                Zomato
              </a>
              <a
                href="https://maps.google.com/?q=Hotel+Garam+Masala+Latur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[80px] border border-border/20 py-3.5 text-center font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-500"
              >
                Map
              </a>
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-border/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.2!2d76.5567!3d18.3968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf83728adef39b%3A0x41e04b11aeb7e6e2!2sLatur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) saturate(0.2) brightness(0.35)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Garam Masala location"
              />
            </div>
          </motion.div>

          {/* Right: Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary/30 mb-6">
              Reserve Your Table
            </p>

            <form onSubmit={handleBooking} className="space-y-5">
              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/25 mb-2 block">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Your name"
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/25 mb-2 block">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                  placeholder="+91 98765 43210"
                  required
                  maxLength={15}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/25 mb-2 block">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/25 mb-2 block">
                    Time *
                  </label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/25 mb-2 block">
                  Number of Guests
                </label>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25].map((n) => (
                    <option key={n} value={n} className="bg-void">{n} {n === 1 ? "Guest" : "Guests"}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground/25 mb-2 block">
                  Special Requests
                </label>
                <textarea
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className={`${inputClass} resize-none`}
                  rows={3}
                  placeholder="Birthday, anniversary, dietary needs..."
                  maxLength={500}
                />
              </div>

              <button
                type="submit"
                className="w-full border border-primary/40 bg-primary/5 py-4 font-heading text-xs tracking-[0.4em] uppercase text-primary hover:bg-primary/10 hover:border-primary/60 transition-all duration-500 mt-4 glow-gold"
              >
                Confirm via WhatsApp
              </button>

              <p className="font-body text-[10px] text-foreground/15 text-center mt-3">
                You'll be redirected to WhatsApp to confirm your reservation instantly.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChapterNight;
