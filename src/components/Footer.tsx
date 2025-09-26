import { motion } from "framer-motion";
import { Heart, Camera, Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Wedding Photography",
    "Pre-Wedding Shoots",
    "Engagement Sessions",
    "Family Portraits",
    "Event Coverage",
    "Corporate Events",
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
    { name: "Blog", href: "#blog" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/vijayphotography", name: "Instagram" },
    { icon: Facebook, href: "https://facebook.com/vijayphotography", name: "Facebook" },
    { icon: Youtube, href: "https://youtube.com/vijayphotography", name: "YouTube" },
  ];

  return (
    <footer className="bg-charcoal border-t border-border">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Logo className="mb-6" />
              <p className="text-cream/70 mb-6 leading-relaxed">
                Capturing love stories with artistic vision and cultural understanding. 
                Specializing in Indian weddings and celebrations across India.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-cream/60 text-sm">
                  <Phone className="w-4 h-4 mr-3 text-gold" />
                  +91 98765 43210
                </div>
                <div className="flex items-center text-cream/60 text-sm">
                  <Mail className="w-4 h-4 mr-3 text-gold" />
                  hello@vijayphotography.com
                </div>
                <div className="flex items-start text-cream/60 text-sm">
                  <MapPin className="w-4 h-4 mr-3 text-gold mt-1" />
                  <span>123 Photography Lane<br />Mumbai, Maharashtra 400001</span>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-cream mb-6">Our Services</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href="#services"
                      className="text-cream/60 hover:text-gold transition-smooth text-sm flex items-center group"
                    >
                      <Camera className="w-3 h-3 mr-2 opacity-50 group-hover:opacity-100 transition-smooth" />
                      {service}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-cream mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="text-cream/60 hover:text-gold transition-smooth text-sm block relative group"
                    >
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-elegant" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter & Social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-cream mb-6">Stay Connected</h3>
              <p className="text-cream/60 text-sm mb-6">
                Follow us for the latest wedding photography inspiration and behind-the-scenes moments.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4 mb-8">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-charcoal-light border border-border rounded-full flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold/50 transition-elegant group"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>

              {/* Awards */}
              <div className="bg-charcoal-light p-4 rounded-xl border border-border">
                <h4 className="text-cream font-semibold text-sm mb-2">Award Winning</h4>
                <div className="flex items-center text-gold-light text-xs">
                  <Heart className="w-3 h-3 mr-1" />
                  Best Wedding Photographer 2023
                </div>
                <div className="flex items-center text-gold-light text-xs mt-1">
                  <Camera className="w-3 h-3 mr-1" />
                  Excellence in Photography Award
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="py-8 border-t border-border"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center text-cream/60 text-sm">
              <span>© {currentYear} Vijay Photography. All rights reserved.</span>
              <Heart className="w-4 h-4 mx-2 text-gold" />
              <span>Made with love in India</span>
            </div>
            
            {/* <div className="flex space-x-6 text-cream/60 text-sm">
              <a href="/privacy" className="hover:text-gold transition-smooth">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-gold transition-smooth">
                Terms of Service
              </a>
              <a href="/sitemap" className="hover:text-gold transition-smooth">
                Sitemap
              </a>
            </div> */}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;