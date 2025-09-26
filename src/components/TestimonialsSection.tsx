import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, Quote, Heart, Calendar } from "lucide-react";
import { useState } from "react";

const TestimonialsSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya & Arjun Sharma",
      location: "Mumbai",
      event: "Wedding",
      date: "December 2023",
      rating: 5,
      image: "/api/placeholder/80/80",
      text: "Vijay captured our wedding day with such artistry and emotion. Every photo tells our love story perfectly. The way he captured the sacred moments during our ceremony was absolutely breathtaking. His attention to detail and ability to blend traditional and modern photography styles made our album truly exceptional.",
      highlight: "Absolutely breathtaking ceremony shots"
    },
    {
      id: 2,
      name: "Kavya & Vikram Patel",
      location: "Delhi",
      event: "Pre-Wedding + Wedding",
      date: "October 2023",
      rating: 5,
      image: "/api/placeholder/80/80",
      text: "From our pre-wedding shoot in Goa to our grand wedding celebration, Vijay was an absolute professional. His creativity and passion shine through every photograph. The drone shots of our beach pre-wedding were stunning, and he made us feel so comfortable throughout the entire process.",
      highlight: "Creative vision and professionalism"
    },
    {
      id: 3,
      name: "Nisha & Rohit Gupta",
      location: "Bangalore",
      event: "Engagement + Wedding",
      date: "November 2023",
      rating: 5,
      image: "/api/placeholder/80/80",
      text: "Choosing Vijay Photography was the best decision we made for our wedding. The quality of images exceeded our expectations. He captured not just moments, but emotions. Our families still talk about how naturally he worked during the ceremonies without being intrusive.",
      highlight: "Exceeded all expectations"
    },
    {
      id: 4,
      name: "Asha & Dev Singh",
      location: "Jaipur",
      event: "Destination Wedding",
      date: "September 2023",
      rating: 5,
      image: "/api/placeholder/80/80",
      text: "Having a destination wedding in Rajasthan, we needed someone who understood both photography and cultural nuances. Vijay delivered beyond our dreams. The palace backdrop photos are absolutely royal, and his team was so coordinated. Every guest complimented the photography quality.",
      highlight: "Perfect for destination weddings"
    },
    {
      id: 5,
      name: "Meera & Karan Joshi",
      location: "Pune",
      event: "Wedding + Reception",
      date: "August 2023",
      rating: 5,
      image: "/api/placeholder/80/80",
      text: "Vijay's artistic eye and technical skills are remarkable. He captured the joy, tears, laughter, and love of our special day beautifully. The candid shots during our reception party were fantastic. We're so grateful to have these memories preserved so beautifully.",
      highlight: "Artistic eye and technical excellence"
    }
  ];

  const stats = [
    { icon: Heart, number: "500+", label: "Happy Couples" },
    { icon: Star, number: "4.9/5", label: "Average Rating" },
    { icon: Calendar, number: "5+", label: "Years Experience" },
    { icon: Quote, number: "100%", label: "Satisfaction Rate" },
  ];

  return (
    <section id="testimonials" ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-4 py-2 bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6"
          >
            Client Love
          </motion.span>
           <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
              What Our
              <span className="block">Couples Say</span>
            </h2>
          <p className="text-xl font-light text-muted-foreground max-w-3xl mx-auto">
            Real stories from real couples whose special moments we've had the honor to capture.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-gold" />
                </div>
                <div className="text-3xl font-bold text-gold mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-elegant relative overflow-hidden">
            {/* Background Quote */}
            <div className="absolute top-8 left-8 opacity-10">
              <Quote className="w-24 h-24 text-gold" />
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gold fill-current" />
              ))}
            </div>

            {/* Testimonial Text */}
            <motion.blockquote
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xl md:text-2xl text-foreground font-light text-center leading-relaxed mb-8 relative z-10"
            >
              "{testimonials[activeTestimonial].text}"
            </motion.blockquote>

            {/* Highlight */}
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-2 bg-gold/10 border border-gold/20 text-gold text-sm font-medium rounded-full">
                {testimonials[activeTestimonial].highlight}
              </span>
            </div>

            {/* Client Info */}
            <motion.div
              key={`${activeTestimonial}-info`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gold/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-10 h-10 text-gold" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">
                {testimonials[activeTestimonial].name}
              </h4>
              <div className="flex items-center justify-center space-x-4 text-muted-foreground text-sm">
                <span>{testimonials[activeTestimonial].location}</span>
                <span>•</span>
                <span>{testimonials[activeTestimonial].event}</span>
                <span>•</span>
                <span>{testimonials[activeTestimonial].date}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Testimonial Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex justify-center space-x-4"
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-4 h-4 rounded-full transition-smooth ${index === activeTestimonial
                  ? "bg-gold shadow-gold"
                  : "bg-border hover:bg-gold/50"
                }`}
            />
          ))}
        </motion.div>

        {/* Additional Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
              className="bg-card p-6 rounded-xl border border-border hover:border-gold/30 transition-elegant group"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-current" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 text-sm line-clamp-3">
                "{testimonial.text.substring(0, 120)}..."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center mr-3">
                  <Heart className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h5 className="font-semibold text-foreground text-sm">{testimonial.name}</h5>
                  <p className="text-muted-foreground text-xs">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;