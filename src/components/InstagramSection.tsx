import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Instagram } from "lucide-react";
import weddingHero from "@/assets/wedding-hero.jpg";
import ceremonyImage from "@/assets/ceremony.jpg";
import couplePortrait from "@/assets/couple-portrait.jpg";
import preweddingImage from "@/assets/prewedding.jpg";
import photographerImage from "@/assets/photographer.jpg";
import heroBride from "@/assets/hero-bride.jpg";

const InstagramSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const instagramImages = [
    { src: weddingHero, alt: "Wedding photography" },
    { src: ceremonyImage, alt: "Wedding ceremony" },
    { src: couplePortrait, alt: "Couple portrait" },
    { src: preweddingImage, alt: "Pre-wedding shoot" },
    { src: photographerImage, alt: "Behind the scenes" },
    { src: heroBride, alt: "Bridal photography" },
  ];

  return (
    <section ref={ref} className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-between items-center mb-12"
        >
          <div>
            <h2 className="text-lg font-sans font-normal text-charcoal-dark tracking-widest">
              FOLLOW ME ON INSTAGRAM
            </h2>
          </div>
          <div>
            <span className="text-lg font-sans font-normal text-charcoal-dark tracking-widest">
              @PIXIESET
            </span>
          </div>
        </motion.div>

        {/* Instagram Gallery */}
        <div className="relative">
          <motion.div
            className="flex space-x-4"
            initial={{ x: -100 }}
            animate={inView ? { x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* First set of images */}
            <motion.div
              className="flex space-x-4 animate-slide-left"
            >
              {[...instagramImages, ...instagramImages].map((image, index) => (
                <motion.div
                  key={index}
                  className="flex-shrink-0 w-64 h-64 rounded-lg overflow-hidden group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative w-full h-full">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-75"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Gradient overlays for infinite scroll effect */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </div>

    </section>
  );
};

export default InstagramSection;