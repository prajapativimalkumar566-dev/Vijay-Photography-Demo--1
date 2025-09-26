import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Masonry from "react-masonry-css";
import { X, Heart, Eye, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBride from "@/assets/hero-bride.jpg";
import couplePortrait from "@/assets/couple-portrait.jpg";
import ceremony from "@/assets/ceremony.jpg";
import prewedding from "@/assets/prewedding.jpg";

const PortfolioGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const categories = [
    { id: "all", name: "All Work", count: 24 },
    { id: "wedding", name: "Wedding", count: 12 },
    { id: "prewedding", name: "Pre-Wedding", count: 8 },
    { id: "portrait", name: "Portraits", count: 6 },
    { id: "ceremony", name: "Ceremonies", count: 10 },
  ];

  // Sample portfolio data with multiple entries for each category
  const portfolioItems = [
    {
      id: 1,
      src: heroBride,
      category: "wedding",
      title: "Radiant Bride",
      couple: "Priya & Arjun",
      date: "December 2023",
      likes: 142,
      views: 1250,
    },
    {
      id: 2,
      src: couplePortrait,
      category: "prewedding",
      title: "Love in Bloom",
      couple: "Nisha & Rohit",
      date: "November 2023",
      likes: 98,
      views: 890,
    },
    {
      id: 3,
      src: ceremony,
      category: "ceremony",
      title: "Sacred Moments",
      couple: "Kavya & Vikram",
      date: "October 2023",
      likes: 167,
      views: 1450,
    },
    {
      id: 4,
      src: prewedding,
      category: "prewedding",
      title: "Garden Romance",
      couple: "Asha & Dev",
      date: "September 2023",
      likes: 123,
      views: 967,
    },
    // Duplicate entries for demonstration
    {
      id: 5,
      src: heroBride,
      category: "portrait",
      title: "Bridal Grace",
      couple: "Meera & Karan",
      date: "August 2023",
      likes: 89,
      views: 756,
    },
    {
      id: 6,
      src: couplePortrait,
      category: "wedding",
      title: "Perfect Union",
      couple: "Sita & Ram",
      date: "July 2023",
      likes: 201,
      views: 1678,
    },
    {
      id: 7,
      src: ceremony,
      category: "ceremony",
      title: "Divine Blessings",
      couple: "Radha & Krishna",
      date: "June 2023",
      likes: 156,
      views: 1234,
    },
    {
      id: 8,
      src: prewedding,
      category: "portrait",
      title: "Timeless Beauty",
      couple: "Lakshmi & Vishnu",
      date: "May 2023",
      likes: 134,
      views: 998,
    },
  ];

  const filteredItems = activeFilter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const breakpointColumnsObj = {
    default: 4,
    1280: 3,
    768: 2,
    500: 1
  };

  return (
    <section id="portfolio" ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-4"
          >
            Our Portfolio
          </motion.span> */}
           <h2 className="text-4xl md:text-6xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
              Love Stories We've
              <span className="block">Captured</span>
            </h2>
          {/* <h2 className="text-4xl md:text-6xl font-light text-black mb-6">
            Love Stories We've
            <span className="text-black block">Captured</span>
          </h2> */}
          <p className="text-xl text-gray-500  font-light max-w-3xl mx-auto">
            Each photograph tells a unique story of love, tradition, and celebration. 
            Explore our collection of unforgettable moments.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 font-light transition-elegant ${
                activeFilter === category.id
                  ? "bg-white border border-gold text-gold shadow-gold"
                  : "bg-charcoal border border-gold/30 text-cream hover:border-gold/60 hover:text-gold hover:bg-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
            >
              {category.name}
              <span className="ml-2 text-sm opacity-70">({category.count})</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="masonry-grid"
            columnClassName="masonry-grid-column"
          >
            <AnimatePresence mode="wait">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={`${activeFilter}-${item.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group relative cursor-pointer overflow-hidden rounded-lg"
                  onClick={() => setSelectedImage(item)}
                  whileHover={{ y: -8 }}
                >
                  <div className="relative">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-auto object-cover transition-elegant group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-elegant">
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="flex items-center justify-between text-cream mb-2">
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="flex items-center">
                              <Heart className="w-4 h-4 mr-1" />
                              {item.likes}
                            </span>
                            <span className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {item.views}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-cream mb-1">{item.title}</h3>
                        <p className="text-gold text-sm">{item.couple}</p>
                        <p className="text-cream/60 text-xs flex items-center mt-2">
                          <Calendar className="w-3 h-3 mr-1" />
                          {item.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </Masonry>
        </motion.div>

        {/* Load More Button */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16"
        >
          <Button 
            variant="outline"
            size="lg"
            className="border-gold/50 text-gold hover:bg-gold/10 px-8 py-4"
          >
            Load More Images
          </Button>
        </motion.div> */}
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              className="absolute top-6 right-6 text-cream hover:text-gold transition-smooth z-10"
              onClick={() => setSelectedImage(null)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-8 h-8" />
            </motion.button>
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-full object-contain rounded-lg"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/90 to-transparent p-6 rounded-b-lg">
                <h3 className="text-2xl font-bold text-cream mb-2">{selectedImage.title}</h3>
                <p className="text-gold text-lg mb-1">{selectedImage.couple}</p>
                <p className="text-cream/60 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {selectedImage.date}
                </p>
                <div className="flex items-center space-x-6 mt-4 text-cream/80">
                  <span className="flex items-center">
                    <Heart className="w-5 h-5 mr-2" />
                    {selectedImage.likes} likes
                  </span>
                  <span className="flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    {selectedImage.views} views
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioGallery;