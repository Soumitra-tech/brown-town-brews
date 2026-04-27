import { motion } from "framer-motion";
import { Coffee, UtensilsCrossed, Users, Bean } from "lucide-react";

// ADD THESE IMPORTS
import coffeeImg from "../assets/coffee.webp";
import foodImg from "../assets/food.webp";
import ambienceImg from "../assets/ambience.webp";
import artImg from "../assets/art.webp";

const stats = [
  { icon: Coffee, value: "8+", label: "Years Brewing" },
  { icon: UtensilsCrossed, value: "120+", label: "Menu Items" },
  { icon: Users, value: "500+", label: "Daily Customers" },
  { icon: Bean, value: "15+", label: "Coffee Varieties" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* Image grid */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-3"
          >
            {[coffeeImg, foodImg, ambienceImg, artImg].map((img, i) => (
              <div
                key={i}
                className={`rounded-xl bg-muted overflow-hidden ${i === 0 ? "row-span-2" : ""}`}
              >
                <div
                  className={`w-full flex items-center justify-center ${
                    i === 0 ? "h-full min-h-[280px]" : "h-36 md:h-40"
                  }`}
                >
                  <img
                    src={img}
                    alt="Cafe"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold font-semibold text-sm uppercase tracking-widest">Our Story</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Crafted with Passion,{" "}
              <span className="text-burgundy">Served with Love</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Born from a love for exceptional coffee and world cuisines, Brown Town Roastery Café has been 
              the heart of the community for over eight years. We source the finest beans, craft every dish 
              with passion, and create a space where every guest feels at home.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From our signature Irani Bun Maska to our hand-pulled espresso shots, every experience at 
              Brown Town is designed to delight your senses and warm your soul.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center p-4 rounded-xl bg-card border border-border">
                  <s.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                  <div className="font-playfair text-2xl font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
