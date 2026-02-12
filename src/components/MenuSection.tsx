import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Search, X, Flame, Leaf } from "lucide-react";

type Dish = {
  name: string;
  price: number;
  desc: string;
  category: "veg" | "nonveg" | "tandoor" | "biryani";
  isVeg: boolean;
  spicy?: boolean;
  popular?: boolean;
};

const dishes: Dish[] = [
  { name: "Paneer Butter Masala", price: 280, desc: "Creamy tomato gravy with soft paneer cubes", category: "veg", isVeg: true, popular: true },
  { name: "Dal Makhani", price: 220, desc: "Slow-cooked black lentils in buttery gravy", category: "veg", isVeg: true },
  { name: "Veg Kolhapuri", price: 240, desc: "Spicy mixed vegetables in Kolhapuri masala", category: "veg", isVeg: true, spicy: true },
  { name: "Malai Kofta", price: 260, desc: "Cottage cheese dumplings in rich cream sauce", category: "veg", isVeg: true },
  { name: "Chicken Butter Masala", price: 320, desc: "Tender chicken in velvety tomato cream sauce", category: "nonveg", isVeg: false, popular: true },
  { name: "Mutton Rogan Josh", price: 380, desc: "Aromatic Kashmiri-style mutton curry", category: "nonveg", isVeg: false, spicy: true },
  { name: "Fish Curry", price: 300, desc: "Fresh fish in tangy coconut-based gravy", category: "nonveg", isVeg: false },
  { name: "Egg Masala", price: 180, desc: "Boiled eggs in spicy onion-tomato gravy", category: "nonveg", isVeg: false },
  { name: "Tandoori Chicken", price: 350, desc: "Clay oven roasted chicken with special spices", category: "tandoor", isVeg: false, popular: true },
  { name: "Paneer Tikka", price: 260, desc: "Charcoal-grilled marinated cottage cheese", category: "tandoor", isVeg: true },
  { name: "Seekh Kebab", price: 300, desc: "Minced mutton skewers from the tandoor", category: "tandoor", isVeg: false, spicy: true },
  { name: "Tandoori Roti", price: 30, desc: "Fresh whole wheat bread from clay oven", category: "tandoor", isVeg: true },
  { name: "Chicken Biryani", price: 320, desc: "Dum-cooked basmati rice with tender chicken", category: "biryani", isVeg: false, popular: true },
  { name: "Mutton Biryani", price: 380, desc: "Slow-cooked mutton layered with fragrant rice", category: "biryani", isVeg: false, popular: true },
  { name: "Veg Biryani", price: 240, desc: "Aromatic rice with garden-fresh vegetables", category: "biryani", isVeg: true },
  { name: "Egg Biryani", price: 260, desc: "Flavorful rice with spiced boiled eggs", category: "biryani", isVeg: false },
];

const categories = [
  { key: "all", label: "All" },
  { key: "veg", label: "Veg" },
  { key: "nonveg", label: "Non-Veg" },
  { key: "tandoor", label: "Tandoor" },
  { key: "biryani", label: "Biryani" },
];

const DishCard = ({ dish }: { dish: Dish }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -5, rotateX: 2, rotateY: 2 }}
        transition={{ duration: 0.3 }}
        onClick={() => setShowModal(true)}
        className="glass rounded-2xl p-5 cursor-pointer hover:border-primary/30 transition-all group"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {dish.isVeg ? (
              <span className="w-4 h-4 border-2 rounded-sm flex items-center justify-center" style={{ borderColor: "hsl(120 60% 45%)" }}>
                <span className="w-2 h-2 rounded-full" style={{ background: "hsl(120 60% 45%)" }} />
              </span>
            ) : (
              <span className="w-4 h-4 border-2 border-destructive rounded-sm flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-destructive" />
              </span>
            )}
            {dish.popular && (
              <span className="text-[10px] uppercase tracking-wider bg-primary/20 text-primary px-2 py-0.5 rounded-full font-semibold">
                Popular
              </span>
            )}
          </div>
          {dish.spicy && <Flame className="h-4 w-4 text-accent" />}
        </div>
        <h3 className="font-display text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
          {dish.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{dish.desc}</p>
        <p className="font-display text-xl font-bold text-gradient-gold">₹{dish.price}</p>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl p-8 max-w-md w-full shadow-luxury"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  {dish.isVeg ? <Leaf className="h-5 w-5 text-primary" /> : <Flame className="h-5 w-5 text-destructive" />}
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">{dish.category}</span>
                </div>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">{dish.name}</h3>
              <p className="text-foreground/70 mb-4">{dish.desc}</p>
              <div className="flex items-center justify-between">
                <p className="font-display text-3xl font-bold text-gradient-gold">₹{dish.price}</p>
                {dish.popular && (
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    ⭐ Popular Choice
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = dishes.filter((d) => {
    const matchCat = activeCategory === "all" || d.category === activeCategory;
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="menu" className="py-20 md:py-32 bg-gradient-dark">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase text-center mb-3">
            Our Menu
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-12">
            Royal <span className="text-gradient-gold">Feast</span>
          </h2>
        </motion.div>

        {/* Search & Filter */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="glass rounded-full flex items-center px-5 py-3 mb-6">
            <Search className="h-4 w-4 text-muted-foreground mr-3" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-foreground placeholder:text-muted-foreground outline-none w-full text-sm"
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.key
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "glass text-foreground/70 hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dish Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((dish) => (
              <DishCard key={dish.name} dish={dish} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground mt-10">No dishes found. Try a different search.</p>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
