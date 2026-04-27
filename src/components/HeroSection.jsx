import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-coffee-dark"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-dark/80 via-coffee-dark/60 to-coffee-dark/90" />

      {/* Decorative coffee bean pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M30 10c-5 0-10 5-10 12s5 12 10 12 10-5 10-12-5-12-10-12zm0 2c1 0 1 20 0 20-4 0-8-4-8-10s4-10 8-10z'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/30 rounded-full px-4 py-2 mb-8"
        >
          <Star className="w-4 h-4 fill-gold text-gold" />
          <span className="text-cream text-sm font-medium">4.5 ★ · 712 Reviews</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-playfair text-4xl sm:text-5xl md:text-7xl font-bold text-cream leading-tight mb-6"
        >
          Brown Town{" "}
          <span className="text-gradient-gold">Roastery</span>{" "}
          Café
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="font-playfair text-lg md:text-2xl text-cream/70 italic mb-10 max-w-2xl mx-auto"
        >
          Where Every Sip Tells a Story
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-gold text-accent-foreground hover:bg-gold/90 font-semibold text-base px-8 py-6 rounded-full shadow-lg">
            <a href="#menu">Order Online</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10 font-semibold text-base px-8 py-6 rounded-full">
            <a href="#menu">Explore Menu</a>
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex justify-center pt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-cream/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
