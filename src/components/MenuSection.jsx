import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Flame } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { categories, menuItems } from "@/data/menuData";
import vegImg from "../assets/veg.webp";
import nvegImg from "../assets/nveg.webp";

const MenuSection = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState("breakfast");
  const [search, setSearch] = useState("");
  const [dietFilter, setDietFilter] = useState("all");

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCat = item.category === activeCategory;
      const matchSearch =
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchDiet = dietFilter === "all" || item.diet === dietFilter;

      return search
        ? matchSearch && matchDiet
        : matchCat && matchDiet;
    });
  }, [activeCategory, search, dietFilter]);

  return (
    <section id="menu" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">
            Our Menu
          </span>

          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-3">
            Curated for Every <span className="text-burgundy">Craving</span>
          </h2>
        </motion.div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8 max-w-2xl mx-auto">

          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            {["all", "veg", "non-veg"].map((d) => (
              <Button
                key={d}
                variant={dietFilter === d ? "default" : "outline"}
                size="sm"
                onClick={() => setDietFilter(d)}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 ${
                  dietFilter === d ? "bg-primary" : ""
                }`}
              >
                {d === "all" && "All"}

                {d === "veg" && (
                  <>
                    <img src={vegImg} alt="Veg" className="w-4 h-4 object-contain" />
                    Veg
                  </>
                )}

                {d === "non-veg" && (
                  <>
                    <img src={nvegImg} alt="Non Veg" className="w-4 h-4 object-contain" />
                    Non-Veg
                  </>
                )}
              </Button>
            ))}
          </div>

        </div>

        {/* Category tabs */}
        {!search && (
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <img src={cat.icon} alt={cat.label} className="w-5 h-5 object-contain" />
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Menu grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                // 👇 improved: rounder corners, stronger hover shadow
                className="group relative bg-background rounded-2xl border border-border overflow-hidden hover:shadow-2xl hover:shadow-amber-900/20 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >

                {/* 👇 improved: taller image + zoom on hover + gradient overlay */}
                <div className="h-52 relative overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* gradient overlay at bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* price tag overlaid on image bottom left */}
                  <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-gold font-bold text-sm px-2.5 py-1 rounded-full">
                    ₹{item.price}
                  </span>

                  {item.isChefSpecial && item.badge && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-gold text-accent-foreground font-semibold shadow-md">
                        ⭐ {item.badge}
                      </Badge>
                    </div>
                  )}

                  {/* diet indicator */}
                  <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm rounded-sm p-0.5">
                    <span
                      className={`inline-block w-4 h-4 rounded-sm border-2 ${
                        item.diet === "veg" || item.diet === "vegan"
                          ? "border-green-veg"
                          : "border-destructive"
                      }`}
                    >
                      <span
                        className={`block w-2 h-2 rounded-full m-auto mt-0.5 ${
                          item.diet === "veg" || item.diet === "vegan"
                            ? "bg-green-veg"
                            : "bg-destructive"
                        }`}
                      />
                    </span>
                  </div>

                </div>

                <div className="p-5">

                  {/* 👇 removed price from here since it's now on the image */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-playfair text-lg font-semibold text-foreground">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.spice }).map((_, i) => (
                        <Flame key={i} className="w-3.5 h-3.5 text-destructive" />
                      ))}
                      {item.spice === 0 && (
                        <span className="text-xs text-muted-foreground">Mild</span>
                      )}
                    </div>

                    {/* 👇 improved: bigger add button with better style */}
                    <Button
                      size="sm"
                      onClick={() => onAddToCart(item)}
                      className="bg-primary hover:bg-primary/90 gap-1.5 rounded-full px-4 font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </Button>

                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>

        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">
              No dishes found. Try a different search or filter.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default MenuSection;
