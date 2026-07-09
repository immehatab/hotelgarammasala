import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishTandoori from "@/assets/dish-tandoori.jpg";
import dishPaneer from "@/assets/dish-paneer.jpg";

type FeastDish = {
  name: string;
  price: string;
  category: string;
  desc: string;
  image: string;
};

const dishes: FeastDish[] = [
  { name: "Chicken Angara", price: "₹320", category: "Tandoor", desc: "Fire-kissed chicken with a smoky char — marinated in fiery spices and roasted in the tandoor until the edges crackle.", image: dishTandoori },
  { name: "Mutton Seekh Kebab", price: "₹380", category: "Tandoor", desc: "Hand-minced, hand-spiced, hand-shaped on skewers — cooked over live coals until they sing with flavor.", image: dishTandoori },
  { name: "Chicken Dum Biryani", price: "₹290", category: "Biryani", desc: "Slow-cooked layers of fragrant basmati and tender chicken, sealed with dough and steamed in the ancient dum tradition.", image: dishBiryani },
  { name: "Mutton Raan Biryani", price: "₹899", category: "Biryani", desc: "A whole leg of mutton, slow-roasted for hours, buried in saffron-kissed rice — the crown jewel of our kitchen.", image: dishBiryani },
  { name: "Butter Chicken", price: "₹340", category: "Curry", desc: "Our Mughlai classic — rich tomato cream, smoky tandoori chicken, finished with aged butter and fenugreek.", image: dishPaneer },
  { name: "Mutton Rogan Josh", price: "₹420", category: "Curry", desc: "Kashmiri spices, slow-braised mutton, crimson gravy — a dish that speaks of mountain kitchens and patience.", image: dishPaneer },
  { name: "Golden Platter", price: "₹1,299", category: "Platter", desc: "A royal spread for four — tandoori starters, biryani, two curries, naan, and dessert. The complete Garam Masala experience.", image: dishBiryani },
  { name: "Maharaja Platter", price: "₹2,499", category: "Platter", desc: "The ultimate feast for eight — mutton raan, chicken biryani, kebabs, curries, breads, and Kesar-Pista kulfi.", image: dishTandoori },
];

const DishReveal = ({ dish, index, isInView }: { dish: FeastDish; index: number; isInView: boolean }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-b border-border/20 py-6 md:py-8 group cursor-pointer relative"
    >
      {/* Hover image reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={hovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 pointer-events-none z-0 hidden md:block"
      >
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover rounded-sm opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/60 to-transparent" />
        {/* Steam effect on hover */}
        <motion.div
          animate={hovered ? { y: [-10, -30], opacity: [0.3, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-0 left-1/2 w-20 h-20 rounded-full"
          style={{ background: "radial-gradient(circle, hsla(0,0%,100%,0.08) 0%, transparent 70%)" }}
        />
      </motion.div>

      <div className="relative z-10 grid grid-cols-[1fr_auto] md:grid-cols-[100px_1fr_auto] gap-4 items-center">
        <span className="hidden md:block font-heading text-[10px] tracking-[0.3em] uppercase text-primary/30">
          {dish.category}
        </span>
        <div>
          <h3 className="font-display text-xl md:text-3xl font-light group-hover:text-primary transition-colors duration-700">
            {dish.name}
          </h3>
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={hovered ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            className="font-body text-xs text-foreground/30 mt-2 max-w-lg overflow-hidden"
          >
            {dish.desc}
          </motion.p>
        </div>
        <p className="font-display text-2xl md:text-3xl font-light text-gradient-gold">
          {dish.price}
        </p>
      </div>
    </motion.div>
  );
};

const ChapterFeast = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="relative py-32 md:py-48" ref={ref}>
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-heading text-[10px] tracking-[0.6em] uppercase text-primary mb-8"
        >
          Chapter III
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[0.9] mb-4"
        >
          The
          <br />
          <span className="text-gradient-gold italic">Feast</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.4 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-16"
        >
          ₹200 – ₹2,499 · Mughlai · Tandoor · Biryani · Royal Platters
        </motion.p>

        {/* Dish list */}
        <div>
          {dishes.map((dish, i) => (
            <DishReveal key={dish.name} dish={dish} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Order CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://www.zomato.com/latur/hotel-garam-masala-1-latur-locality/order"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary/40 bg-primary/5 px-10 py-4 font-heading text-xs tracking-[0.4em] uppercase text-primary hover:bg-primary/15 hover:border-primary/60 transition-all duration-500 glow-gold"
          >
            Order on Zomato
          </a>
          <a
            href="https://www.swiggy.com/city/latur/hotel-garam-masala-khori-galli-khori-galii-rest666372"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-border/30 px-10 py-4 font-heading text-xs tracking-[0.4em] uppercase text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-500"
          >
            Order on Swiggy
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ChapterFeast;
