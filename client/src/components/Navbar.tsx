import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logoPngPath from "@assets/ChatGPT_Image_Feb_18,_2026,_11_24_17_PM_1772001655815.png";
import icon1 from "@assets/1_1772163877197.png";
import icon2 from "@assets/2_1772163877200.png";
import icon3 from "@assets/3_1772163877202.png";
import icon4 from "@assets/4_1772163877203.png";
import icon5 from "@assets/5_1772163877204.png";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const socialIcons = [
    { src: icon1, alt: "LinkedIn" },
    { src: icon2, alt: "Facebook" },
    { src: icon3, alt: "YouTube" },
    { src: icon4, alt: "Pinterest" },
    { src: icon5, alt: "Instagram" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Social Icons - Slides down from behind the menu */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ 
          y: isScrolled ? 0 : -50,
          opacity: isScrolled ? 1 : 0
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute top-full left-0 right-0 flex justify-center pointer-events-none"
      >
        <div className="w-1/2 flex justify-around items-center pointer-events-auto bg-background/90 backdrop-blur-sm py-4 px-8 rounded-b-2xl shadow-md border-x border-b border-border/50">
          {socialIcons.map((icon, i) => (
            <a key={i} href="#" className="transition-transform hover:scale-110">
              <img src={icon.src} alt={icon.alt} className="h-12 w-12 object-contain" />
            </a>
          ))}
        </div>
      </motion.div>

      <header
        className={`relative z-10 transition-all duration-300 ${
          isScrolled ? "glass-nav shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img 
              src={logoPngPath} 
              alt="metaworks collective logo" 
              className="w-10 h-10 object-contain"
            />
            <span className="ml-2 font-display text-xl font-semibold text-foreground tracking-wide hidden sm:block">
              metaworks collective
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-foreground/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link href="/contact">
              <Button className="bg-primary hover:bg-[#624a41] text-white rounded-full px-6 font-medium transition-all duration-300 shadow-md hover:shadow-lg group">
                Schedule a Call
                <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">
                  &gt;
                </span>
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b border-border overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-medium py-2 border-b border-border/50 ${
                      location === link.href ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full mt-4 bg-primary text-white rounded-full">
                    Schedule a Call &gt;
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
