import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">
            Visit Us
          </span>

          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-3">
            Find Your <span className="text-burgundy">Way Here</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">

          {/* Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border mb-8 h-56">
    <iframe
      title="Brown Town Roastery Cafe"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3496.2022578320775!2d86.1804622!3d22.7951873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e3e758d8349f%3A0x289a2bdfebe0ca41!2sBrown%20Town%20Roastery%20Caf%C3%A9!5e1!3m2!1sen!2sus!4v1777191995145!5m2!1sen!2sus"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>

            <div className="space-y-4">

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">
                    Brown Town Roastery Café
                  </p>
                  <p className="text-sm text-muted-foreground">
                    K Road, in front of Brown Bunch Bakery, Bistupur,
                    Jamshedpur, Jharkhand 831001
                  </p>
                </div>
              </div>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-foreground hover:text-gold transition-colors"
              >
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>090310 08449</span>
              </a>

              <a
                href="mailto:hello@browntown.cafe"
                className="flex items-center gap-3 text-foreground hover:text-gold transition-colors"
              >
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>hello@browntown.cafe</span>
              </a>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p>Mon – Fri: 9:00 AM – 10:00 PM</p>
                  <p>Sat – Sun: 8:00 AM – 11:00 PM</p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">
                Name
              </label>

              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your name"
                required
                className="bg-background"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">
                Email
              </label>

              <Input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
                required
                className="bg-background"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">
                Message
              </label>

              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell us about your reservation or query..."
                rows={5}
                required
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gold text-accent-foreground hover:bg-gold/90 font-semibold gap-2"
            >
              <Send className="w-4 h-4" />
              Send Message
            </Button>

          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
