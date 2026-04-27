import { useState, useEffect } from "react";
import { Menu, X, MapPin, Phone, ShoppingCart, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Specialties", href: "#specialties" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ cartCount, onCartClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <img
            src="/dp.jpeg"
            alt="Brown Town Roastery Logo"
            className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-full"
          />

          <span className="font-playfair text-xl md:text-2xl font-bold text-foreground">
            Brown Town <span className="text-gold">Roastery</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">

          <a
            href="tel:+919876543210"
            className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <Phone className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <MapPin className="w-4 h-4" />
          </a>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
          >
            {dark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Cart */}
          <button
            onClick={onCartClick}
            className="relative p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <Button
            asChild
            size="sm"
            className="hidden md:inline-flex bg-gold text-accent-foreground hover:bg-gold/90 font-semibold"
          >
            <a href="#menu">Order Online</a>
          </Button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-b border-border overflow-hidden"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">

              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 text-foreground font-medium rounded-md hover:bg-muted/50"
                >
                  {l.label}
                </a>
              ))}

              <Button className="mt-2 bg-gold text-accent-foreground hover:bg-gold/90 font-semibold">
                Order Online
              </Button>

            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Navbar;
