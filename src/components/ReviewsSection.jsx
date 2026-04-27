import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "@/data/menuData";

// ADD THESE IMPORTS
import googleImg from "../assets/review.webp";
import tripImg from "../assets/trip.jpg";
import zomatoImg from "../assets/zomato.webp";

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((c) => (c + 1) % reviews.length);

  return (
    <section id="reviews" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-3">
            What Our Guests <span className="text-burgundy">Say</span>
          </h2>
        </motion.div>

        {/* Rating highlight */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-6 h-6 ${i < 4 ? "fill-gold text-gold" : "fill-gold/50 text-gold/50"}`} />
            ))}
          </div>
          <span className="font-playfair text-2xl font-bold text-foreground">4.5/5</span>
          <span className="text-muted-foreground text-sm">from 712 reviews</span>
        </div>

        {/* Review carousel */}
        <div className="relative max-w-2xl mx-auto">
          <button onClick={prev} className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-colors z-10">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={next} className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-colors z-10">
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="overflow-hidden">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="text-center px-8"
            >
              <div className="flex justify-center mb-4">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-foreground italic leading-relaxed mb-6">
                "{reviews[current].text}"
              </p>
              <p className="font-semibold text-foreground">{reviews[current].name}</p>
              <p className="text-sm text-muted-foreground">{reviews[current].date}</p>
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? "bg-gold w-6" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust badges REPLACED WITH IMAGES */}
        <div className="flex items-center justify-center gap-8 mt-12 text-muted-foreground text-sm">
          <span className="flex items-center gap-2">
            <img src={googleImg} alt="Google Reviews" className="w-5 h-5 object-contain" />
            Google Reviews
          </span>
          <span className="flex items-center gap-2">
            <img src={tripImg} alt="TripAdvisor" className="w-5 h-5 object-contain" />
            TripAdvisor
          </span>
          <span className="flex items-center gap-2">
            <img src={zomatoImg} alt="Zomato" className="w-5 h-5 object-contain" />
            Zomato
          </span>
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;  
