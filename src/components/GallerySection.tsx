import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80", alt: "Biryani dish", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80", alt: "Tandoori chicken", span: "" },
  { src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80", alt: "Naan bread", span: "" },
  { src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80", alt: "Indian curry", span: "" },
  { src: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&q=80", alt: "Restaurant interior", span: "" },
  { src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80", alt: "Spices collection", span: "col-span-2" },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-20 md:py-32 bg-gradient-dark">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase text-center mb-3">
            Gallery
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-12">
            A Feast for the <span className="text-gradient-gold">Eyes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`${img.span} rounded-xl overflow-hidden cursor-pointer group relative`}
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-foreground/70 hover:text-foreground"
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={lightbox.replace("w=600", "w=1200").replace("w=400", "w=1200")}
              alt="Gallery preview"
              className="max-w-full max-h-[85vh] rounded-xl shadow-luxury object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
