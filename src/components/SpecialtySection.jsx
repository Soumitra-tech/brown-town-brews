import { motion } from "framer-motion";
import { brewingMethods } from "@/data/menuData";

const signatureExperiences = [
  { name: "Sushi Bar", description: "Authentic Japanese rolls crafted with precision and the freshest ingredients.", icon: "🍣" },
  { name: "Tandoori Platter", description: "Clay-oven specialties with smoky char and aromatic marinades.", icon: "🫓" },
  { name: "Lebanese Mezze", description: "A vibrant spread of hummus, falafel, and warm pita — perfect for sharing.", icon: "🧆" },
  { name: "Thai Curry", description: "Fragrant coconut curries that transport you to the streets of Bangkok.", icon: "🍛" },
];

const SpecialtySection = () => {
  return (
    <section id="specialties" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Coffee Journey */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">The Coffee Journey</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-3">
            From Bean to <span className="text-burgundy">Cup</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {brewingMethods.map((method, i) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center p-8 rounded-2xl bg-card border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{method.icon}</div>
              <h3 className="font-playfair text-xl font-bold text-foreground mb-3">{method.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{method.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Signature Experiences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">Signature Experiences</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-3">
            World Cuisines, <span className="text-burgundy">One Roof</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {signatureExperiences.map((exp, i) => (
            <motion.div
              key={exp.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-coffee-light/10 to-burgundy/10 border border-border p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{exp.icon}</div>
              <h3 className="font-playfair text-lg font-bold text-foreground mb-2">{exp.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtySection;
