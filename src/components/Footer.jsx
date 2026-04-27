  import { Input } from "@/components/ui/input";
  import { Button } from "@/components/ui/button";
  import { Instagram, Facebook, Twitter } from "lucide-react";
  import { useState } from "react";

  const Footer = () => {
    const [email, setEmail] = useState("");

    return (
      <footer className="bg-coffee-dark text-cream/80 py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
            {/* Quick links */}
            <div>
              <h3 className="font-playfair text-lg font-bold text-cream mb-4">Quick Links</h3>
              <nav className="space-y-2 text-sm">
                {["Home", "Menu", "Specialties", "Gallery", "Reviews", "Contact"].map((l) => (
                  <a key={l} href={`#${l.toLowerCase()}`} className="block hover:text-gold transition-colors">
                    {l}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="font-playfair text-lg font-bold text-cream mb-4">Get in Touch</h3>
              <p className="text-sm mb-2"> K Road, in front of Brown Bunch Bakery, Bistupur, Jamshedpur</p>
              <p className="text-sm mb-2">Jharkhand 831001</p>
              <p className="text-sm mb-4">+91 98765 43210</p>
              <div className="flex gap-3">
                <a href="#" className="p-2 rounded-full bg-cream/10 hover:bg-gold hover:text-accent-foreground transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-cream/10 hover:bg-gold hover:text-accent-foreground transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-cream/10 hover:bg-gold hover:text-accent-foreground transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-playfair text-lg font-bold text-cream mb-4">Stay Updated</h3>
              <p className="text-sm mb-4">Subscribe for exclusive offers and new menu launches.</p>
              <form
                onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); setEmail(""); }}
                className="flex gap-2"
              >
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/40 flex-1"
                />
                <Button type="submit" className="bg-gold text-accent-foreground hover:bg-gold/90 font-semibold shrink-0">
                  Join
                </Button>
              </form>
            </div>
          </div>

          <div className="border-t border-cream/10 pt-6 text-center text-sm text-cream/50">
            <p>© 2026 Brown Town Roastery Café. Made by Soumita Mahapatra and ☕</p>
          </div>
        </div>
      </footer>
    );
  };

  export default Footer;
