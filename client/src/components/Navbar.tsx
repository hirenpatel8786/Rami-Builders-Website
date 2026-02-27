import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  
  const isDarkPage = location === "/services";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/perspectives", label: "Perspectives" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <>
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-700",
        scrolled ? "bg-background/80 backdrop-blur-xl border-b py-4" : "bg-transparent py-8",
        isDarkPage && !scrolled ? "text-white" : ""
      )}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/">
            <div className="font-heading text-xl md:text-2xl font-bold tracking-tighter cursor-pointer" data-testid="nav-logo">RAMI BUILDERS</div>
          </Link>
          
          <div className="hidden md:flex space-x-12 text-[11px] font-bold uppercase tracking-[0.2em]">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div className={cn(
                  "hover:opacity-50 transition-opacity cursor-pointer",
                  location === link.href && "opacity-40"
                )}>
                  {link.label}
                </div>
              </Link>
            ))}
          </div>

          <button 
            className="md:hidden" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-start justify-center p-12 space-y-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="text-5xl font-bold tracking-tighter uppercase cursor-pointer"
                >
                  {link.label}
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
