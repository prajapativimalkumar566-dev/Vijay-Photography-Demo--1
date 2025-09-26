import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Camera, Heart, Users, Calendar, Star, Crown, Gift, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ServicesSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const packages = [
    {
      icon: Crown,
      title: "AN EPIC WEDDING CELEBRATION",
      subtitle: "Premium Wedding Package",
      description: "Complete wedding coverage from engagement to reception, capturing every precious moment of your special day.",
      quote: "We captured the most magical moments from dawn to dusk, creating memories that will last a lifetime. Every smile, every tear, every dance - beautifully preserved.",
      features: [
        "Full day wedding coverage (12+ hours)",
        "Engagement & pre-wedding sessions", 
        "500+ edited high-resolution images",
        "Online gallery for 2 years",
        "Same day highlights reel"
      ],
      price: "₹1,50,000",
      popular: true,
    },
    {
      icon: Heart,
      title: "ROMANTIC PRE-WEDDING STORY",
      subtitle: "Pre-Wedding Shoot",
      description: "Romantic sessions capturing your unique love story in breathtaking locations.",
      quote: "Through scenic landscapes and intimate moments, we crafted a visual narrative of their beautiful journey together. Love in its purest form.",
      features: [
        "4-hour outdoor session",
        "Multiple location options",
        "100+ edited images",
        "Drone shots included"
      ],
      price: "₹35,000",
      popular: false,
    },
    {
      icon: Users,
      title: "TIMELESS FAMILY MOMENTS",
      subtitle: "Family Portraits",
      description: "Beautiful family celebrations and milestone moments, elegantly captured.",
      quote: "Generations brought together in perfect harmony. These portraits will grace their home for years to come, telling their family's beautiful story.",
      features: [
        "2-hour family session",
        "Indoor or outdoor options",
        "50+ edited images",
        "Print package available"
      ],
      price: "₹15,000",
      popular: false,
    },
  ];

  const addOns = [
    {
      icon: Gift,
      title: "Wedding Album",
      description: "Premium coffee table book",
      price: "₹8,000",
    },
    {
      icon: Star,
      title: "Drone Photography",
      description: "Aerial shots and videos",
      price: "₹5,000",
    },
    {
      icon: Clock,
      title: "Extended Hours",
      description: "Additional coverage time",
      price: "₹3,000/hr",
    },
    {
      icon: Calendar,
      title: "Rush Delivery",
      description: "48-hour turnaround",
      price: "₹10,000",
    },
  ];

  return (
    <section id="services" ref={ref} className="py-24 bg-gradient-elegant">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-2 bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6"
            >
              Our Packages
            </motion.span>
          <h2 className="text-4xl md:text-6xl font-display font-light text-charcoal-dark mb-8 tracking-wide">
            Photography
            <span className="text-gradient-sage block font-normal">Packages</span>
          </h2>
          <p className="text-xl text-stone max-w-3xl mx-auto leading-relaxed">
            Elegantly crafted packages designed to capture every precious moment 
            of your special celebrations with timeless artistry.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-1 gap-12 mb-20">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <Card className="overflow-hidden shadow-elegant hover:shadow-sage transition-all duration-500 border-0 bg-white/80 backdrop-blur-sm">
                <div className={`grid lg:grid-cols-5 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Image Section */}
                  <div className={`lg:col-span-3 relative overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <motion.div
                      className="aspect-[4/3] lg:aspect-auto lg:h-full"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <Camera className="w-16 h-16 text-primary opacity-40" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/20 via-transparent to-transparent" />
                    </motion.div>
                    {pkg.popular && (
                      <div className="absolute top-6 left-6">
                        <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                          Most Popular
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content Section */}
                  <div className={`lg:col-span-2 p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 1 ? -30 : 30 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                    >
                      <h3 className="text-2xl lg:text-3xl font-display font-light text-charcoal-dark mb-3 tracking-wide leading-tight">
                        {pkg.title}
                      </h3>
                      
                      <p className="text-stone text-lg mb-6 leading-relaxed italic">
                        &ldquo;{pkg.quote}&rdquo;
                      </p>

                      <div className="space-y-3 mb-8">
                        {pkg.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start text-charcoal-dark">
                            <Star className="w-4 h-4 text-primary mr-3 mt-1 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-3xl font-light text-primary mb-1">{pkg.price}</div>
                          <div className="text-sm text-stone">Starting from</div>
                        </div>
                        
                        <Button 
                          variant="elegant"
                          className="group/btn"
                        >
                          Read More
                          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-primary/10 shadow-elegant"
        >
          <h3 className="text-3xl font-display font-light text-charcoal-dark mb-8 text-center tracking-wide">
            Additional Services
          </h3>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {addOns.map((addon, index) => {
              const Icon = addon.icon;
              return (
                <motion.div
                  key={addon.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="text-center p-6 bg-white/80 rounded-2xl border border-primary/10 hover:border-primary/30 transition-elegant group hover:shadow-sage"
                  whileHover={{ y: -6 }}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-smooth">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-charcoal-dark mb-2">{addon.title}</h4>
                  <p className="text-stone text-sm mb-3 leading-relaxed">{addon.description}</p>
                  <div className="text-xl font-light text-primary">{addon.price}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-20"
        >
          <h3 className="text-3xl font-display font-light text-charcoal-dark mb-6 tracking-wide">
            Need a Custom Package?
          </h3>
          <p className="text-stone text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Every celebration is unique. Let&apos;s discuss your requirements and create 
            a personalized photography package that perfectly fits your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              variant="professional"
              size="lg"
              className="px-8 py-4 text-lg font-medium"
            >
              Get Custom Quote
            </Button>
            <Button 
              variant="elegant" 
              size="lg"
              className="px-8 py-4 text-lg"
            >
              Schedule Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;