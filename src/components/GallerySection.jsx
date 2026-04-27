import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// ADD THESE IMPORTS
import latteImg from "../assets/latte.webp";
import sweetImg from "../assets/sweet1.webp";
import sushiImg from "../assets/sushi.webp";
import woodImg from "../assets/wood.jpg";

import ambience2Img from "../assets/ambience2.webp";
import artImg from "../assets/art.webp";
import ambience1Img from "../assets/ambience1.webp";

import btsImg from "../assets/bts.webp";
import bts1Img from "../assets/bts1.webp";

const galleryCategories = ["All", "Food", "Ambiance", "Behind the Scenes"];

const galleryItems = [
  { id: 1, category: "Food", image: latteImg, label: "Latte Art" },
  { id: 2, category: "Ambiance", image: ambience2Img, label: "Cozy Corner" },
  { id: 3, category: "Food", image: sweetImg, label: "Dessert Platter" },
  { id: 4, category: "Behind the Scenes", image: btsImg, label: "Bean Roasting" },
  { id: 5, category: "Food", image: sushiImg, label: "Sushi Selection" },
  { id: 6, category: "Ambiance", image: artImg, label: "Evening Vibes" },
  { id: 7, category: "Food", image: woodImg, label: "Wood-Fired Pizza" },
  { id: 8, category: "Behind the Scenes", image: bts1Img, label: "Chef at Work" },
  { id: 9, category: "Ambiance", image: ambience1Img, label: "Garden Seating" },
];

const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  // ✅ FIXED HERE (removed TypeScript)
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === activeFilter);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">
            Gallery
          </span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-3">
            A Feast for the <span className="text-burgundy">Eyes</span>
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`break-inside-avoid rounded-xl overflow-hidden bg-gradient-to-br from-coffee-light/10 to-burgundy/10 border border-border cursor-pointer hover:shadow-lg transition-shadow group ${
                  i % 3 === 0
                    ? "h-64"
                    : i % 3 === 1
                    ? "h-48"
                    : "h-56"
                }`}
                onClick={() => setLightbox(item.id)}
              >
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 overflow-hidden group">
                  <div className="w-full h-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <span className="text-sm font-medium text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <p className="text-center text-muted-foreground mt-8 text-sm">
          Tag us{" "}
          <span className="text-gold font-semibold">
            @browntownroastery
          </span>{" "}
          to get featured!
        </p>

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setLightbox(null)}
            >
              <button
                className="absolute top-6 right-6 text-foreground"
                onClick={() => setLightbox(null)}
              >
                <X className="w-8 h-8" />
              </button>

              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="bg-card rounded-2xl p-12 flex flex-col items-center gap-4 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={galleryItems.find(
                    (g) => g.id === lightbox
                  )?.image}
                  alt="Gallery"
                  className="w-full h-64 object-cover rounded-xl"
                />

                <p className="font-playfair text-xl font-bold text-foreground">
                  {
                    galleryItems.find(
                      (g) => g.id === lightbox
                    )?.label
                  }
                </p>

                <p className="text-sm text-muted-foreground">
                  {
                    galleryItems.find(
                      (g) => g.id === lightbox
                    )?.category
                  }
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GallerySection;
