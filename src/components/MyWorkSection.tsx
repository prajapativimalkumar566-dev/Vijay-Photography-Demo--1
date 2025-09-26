import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import couplePortrait from "@/assets/couple-portrait.jpg";
import ceremonyImage from "@/assets/ceremony.jpg";
import preweddingImage from "@/assets/prewedding.jpg";

const MyWorkSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const workCategories = [
    {
      title: "Portraits",
      image: couplePortrait,
      bgColor: "bg-cream-white",
      textColor: "text-charcoal-dark",
    },
    {
      title: "Family",
      image: ceremonyImage,
      bgColor: "bg-[#A9B395]",
      textColor: "text-white",
      featured: true,
    },
    {
      title: "Pregnancy",
      image: preweddingImage,
      bgColor: "bg-warm-gray",
      textColor: "text-charcoal-dark",
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-light text-charcoal-dark tracking-wider mb-4">
            VIEW MY WORK
          </h2>
        </motion.div>

        {/* Work Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {workCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative ${category.bgColor} rounded-lg overflow-hidden ${
                category.featured ? "md:h-[600px]" : "md:h-[500px]"
              } group cursor-pointer hover:scale-[1.02] transition-all duration-500`}
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <motion.img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7 }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-500" />
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center items-center text-center h-[calc(100%-16rem)] md:h-[calc(100%-20rem)]">
                <motion.h3
                  className={`text-3xl md:text-4xl font-display font-light ${category.textColor} mb-6 tracking-wide`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {category.title}
                </motion.h3>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    className={`${
                      "border-charcoal-dark text-charcoal-dark hover:bg-charcoal-dark hover:text-white"
                    } font-light tracking-widest text-sm px-8 py-3 transition-all duration-300`}
                  >
                    SEE GALLERY
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyWorkSection;