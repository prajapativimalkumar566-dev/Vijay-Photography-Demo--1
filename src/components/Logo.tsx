import { motion } from "framer-motion";
import logo from "@/assets/logo-new.png";

const Logo = ({ className = "" }) => {
  return (
    <motion.div
      className={`flex items-center ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.img
        src={logo}
        alt="Vijay Photography"
        className="h-12 w-auto logo-glow transition-elegant hover:scale-105"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="ml-3 hidden md:block"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h1 className="text-xl font-bold text-gradient-gold">
          Vijay Photography
        </h1>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">
          Luxury Wedding Photography
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Logo;