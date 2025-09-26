import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Camera, Heart, Star } from "lucide-react";
import { useInView } from "react-intersection-observer";
import PhotoSlider from "./PhotoSlider";

const HeroSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const floatingElements = [
    { icon: Camera, delay: 0.5 },
    { icon: Heart, delay: 1.2 },
    { icon: Star, delay: 1.8 },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Background Photo Slider */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <div className="w-full h-full">
            <PhotoSlider />
          </div>
          <div className="absolute inset-0 bg-white/40" />
        </motion.div>
      </div>

      {/* Floating Animation Elements */}
      {floatingElements.map((element, index) => {
        const Icon = element.icon;
        return (
          <motion.div
            key={index}
            className="absolute text-black/20"
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { 
              opacity: 1, 
              scale: 1,
              y: [0, -20, 0],
            } : {}}
            transition={{
              duration: 0.8,
              delay: element.delay,
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            style={{
              left: `${20 + index * 25}%`,
              top: `${30 + index * 20}%`,
            }}
          >
            <Icon className="w-8 h-8 md:w-12 md:h-12" />
          </motion.div>
        );
      })}

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-4xl"
        >         
          {/* Main Heading */}
            {/* <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
            >
              <span className="text-black">Beautiful</span>
              <br />
              <span className="text-black">Moments</span>
            </motion.h1> */}

          {/* Subtitle */}
          {/* <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-black/70 mb-8 max-w-2xl leading-relaxed"
          >
            Creating timeless wedding memories that last forever.
          </motion.p> */}

          {/* Stats */}
          {/* <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-8 mb-12"
          >
            {[
              { number: "500+", label: "Weddings" },
              { number: "5+", label: "Years" },
              { number: "50+", label: "Couples" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-black mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-black/60 uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div> */}        
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-black/50 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1 h-3 bg-black rounded-full mt-2"
            animate={{ height: [12, 6, 12] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;