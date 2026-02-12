import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarDays, Clock, Users, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const BookingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error("Please fill all required fields");
      return;
    }
    // WhatsApp integration
    const text = `🍽️ Table Booking Request\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}\nNote: ${form.message || "None"}`;
    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
    toast.success("Redirecting to WhatsApp for confirmation!");
  };

  return (
    <section id="booking" className="py-20 md:py-32 bg-gradient-section">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase text-center mb-3">
            Reservations
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-4">
            Book Your <span className="text-gradient-gold">Table</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-md mx-auto mb-12">
            Reserve your spot for an unforgettable dining experience. We confirm via WhatsApp.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto glass rounded-2xl p-8 shadow-luxury"
        >
          <div className="space-y-5">
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">Full Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-input rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none border border-border focus:border-primary transition-colors"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">Phone Number *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-input rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none border border-border focus:border-primary transition-colors"
                placeholder="+91 98765 43210"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" /> Date *
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-input rounded-lg px-4 py-3 text-foreground outline-none border border-border focus:border-primary transition-colors"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> Time *
                </label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full bg-input rounded-lg px-4 py-3 text-foreground outline-none border border-border focus:border-primary transition-colors"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> Number of Guests
              </label>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full bg-input rounded-lg px-4 py-3 text-foreground outline-none border border-border focus:border-primary transition-colors"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">Special Requests</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-input rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none border border-border focus:border-primary transition-colors resize-none"
                rows={3}
                placeholder="Birthday, anniversary, dietary needs..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground tracking-wide uppercase hover:scale-[1.02] transition-transform"
          >
            <MessageCircle className="h-4 w-4" />
            Book via WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
