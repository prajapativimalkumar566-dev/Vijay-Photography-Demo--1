import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Camera, User, Heart, Phone, BookOpen } from "lucide-react";
import BookingForm from "./BookingForm";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Portfolio", href: "#portfolio", icon: Camera },
    { name: "About", href: "#about", icon: User },
    { name: "Services", href: "#services", icon: Heart },
    { name: "Blog", href: "#blog", icon: BookOpen },
    { name: "Contact", href: "#contact", icon: Phone },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-elegant ${
        scrolled 
          ? "bg-white border-b border-black/10 shadow-elegant" 
          : "bg-white/95 backdrop-blur-md"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Left Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(0, 2).map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="group flex items-center space-x-2 text-charcoal-dark hover:text-black transition-smooth font-sans tracking-wider text-sm"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <span className="relative">
                    {item.name.toUpperCase()}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-elegant" />
                  </span>
                </motion.a>
              );
            })}
          </div>

          {/* Center Logo/Brand */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-2xl md:text-3xl font-display font-light text-charcoal-dark tracking-[0.3em] mb-1">
              VIJAY
            </h1>
            <p className="text-xs font-sans text-charcoal-dark/70 tracking-widest">
              MODERN PORTRAIT & WEDDING PHOTOGRAPHY
            </p>
          </motion.div>

          {/* Right Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(2).map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="group flex items-center space-x-2 text-charcoal-dark hover:text-black transition-smooth font-sans tracking-wider text-sm"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: (index + 2) * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <span className="relative">
                    {item.name.toUpperCase()}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-elegant" />
                  </span>
                </motion.a>
              );
            })}
          </div>


          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 text-charcoal-dark hover:text-black transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-lg border-b border-black/10 shadow-elegant"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-6 py-4 space-y-4">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 text-charcoal-dark hover:text-black transition-smooth py-3 border-b border-black/10 last:border-b-0 font-sans tracking-wider text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name.toUpperCase()}</span>
                    </motion.a>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="pt-4"
                >
                  <Button 
                    variant="outline" 
                    className="w-full border-black text-charcoal-dark hover:bg-black hover:text-white transition-elegant font-sans tracking-wider"
                    onClick={() => setIsBookingOpen(true)}
                  >
                    BOOK SESSION
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      
      <BookingForm 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </motion.header>
  );
};

export default Navigation;