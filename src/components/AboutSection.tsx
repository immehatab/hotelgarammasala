import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Award, Users, Clock } from "lucide-react";

const stats = [
  { icon: Clock, value: "15+", label: "Years of Legacy" },
  { icon: Users, value: "50K+", label: "Happy Guests" },
  { icon: Award, value: "12", label: "Awards Won" },
  { icon: Flame, value: "200+", label: "Signature Dishes" },
];

const timeline = [
  { year: "2008", title: "The Beginning", desc: "A small 20-seat restaurant with a big dream in Latur." },
  { year: "2013", title: "First Expansion", desc: "Expanded to 100 seats with a dedicated Tandoor kitchen." },
  { year: "2018", title: "Award Winning", desc: "Recognized as Latur's #1 family dining destination." },
  { year: "2024", title: "New Chapter", desc: "Renovated with a modern kitchen and royal dining hall." },
];

const FadeInSection = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-section">
      <div className="container mx-auto px-4">
        <FadeInSection>
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase text-center mb-3">
            Our Story
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-16">
            A Legacy of <span className="text-gradient-gold">Flavors</span>
          </h2>
        </FadeInSection>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <FadeInSection key={stat.label} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center hover:scale-105 transition-transform">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="font-display text-3xl md:text-4xl font-bold text-gradient-gold">{stat.value}</p>
                <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          {timeline.map((item, i) => (
            <FadeInSection key={item.year} delay={i * 0.15}>
              <div className="flex gap-6 mb-10 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                    <span className="text-primary text-xs font-bold">{item.year}</span>
                  </div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                </div>
                <div className="pb-2">
                  <h3 className="font-display text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* Testimonials */}
        <FadeInSection delay={0.2}>
          <div className="mt-20 max-w-3xl mx-auto">
            <h3 className="font-display text-2xl font-semibold text-center mb-8">
              What Our Guests Say
            </h3>
            <div className="glass rounded-2xl p-8 text-center">
              <p className="text-foreground/80 italic text-lg font-display leading-relaxed mb-6">
                "The biryani here is unlike anything I've ever tasted. Every grain of rice carries the essence of authentic Mughlai cooking. This is not just a restaurant, it's an experience."
              </p>
              <p className="text-primary font-semibold">— Rajesh Patil</p>
              <p className="text-muted-foreground text-sm">Regular Guest since 2010</p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default AboutSection;
