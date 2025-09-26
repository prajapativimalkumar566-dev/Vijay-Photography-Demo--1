import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, Camera, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Message Sent Successfully! 🎉",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      eventType: "",
      message: "",
    });
    
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 87654 32109"],
      subtitle: "Available 9 AM - 9 PM",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["hello@vijayphotography.com", "bookings@vijayphotography.com"],
      subtitle: "We respond within 4 hours",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["123 Photography Lane", "Mumbai, Maharashtra 400001"],
      subtitle: "By appointment only",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Sat: 9 AM - 9 PM", "Sunday: 10 AM - 6 PM"],
      subtitle: "Events coverage 24/7",
    },
  ];

  const eventTypes = [
    "Wedding",
    "Pre-Wedding",
    "Engagement",
    "Baby Shower",
    "Birthday Party",
    "Corporate Event",
    "Family Portrait",
    "Other",
  ];

  return (
    <section id="contact" ref={ref} className="py-24 bg-charcoal-light relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 opacity-5">
          <Camera className="w-32 h-32 text-gold" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-5">
          <Heart className="w-24 h-24 text-gold" />
        </div>
        <div className="absolute top-1/2 left-1/4 opacity-5">
          <Star className="w-16 h-16 text-gold" />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-cream mb-6">
            Let's Create
            <span className="text-gradient-gold block">Magic Together</span>
          </h2>
          <p className="text-xl text-cream/70 max-w-3xl mx-auto">
            Ready to capture your special moments? Let's discuss your photography needs 
            and create something beautiful together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold text-cream mb-8">Get In Touch</h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className="flex items-start space-x-4 p-4 bg-charcoal rounded-xl border border-border hover:border-gold/30 transition-elegant group"
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-smooth">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-cream mb-1">{info.title}</h4>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-cream/80 text-sm">{detail}</p>
                      ))}
                      <p className="text-gold text-xs mt-1">{info.subtitle}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-8 p-6 bg-charcoal rounded-xl border border-border"
            >
              <h4 className="font-semibold text-cream mb-4">Why Choose Us?</h4>
              <div className="space-y-3">
                <div className="flex items-center text-cream/80 text-sm">
                  <Star className="w-4 h-4 text-gold mr-2" />
                  500+ Happy Couples
                </div>
                <div className="flex items-center text-cream/80 text-sm">
                  <Star className="w-4 h-4 text-gold mr-2" />
                  5+ Years Experience
                </div>
                <div className="flex items-center text-cream/80 text-sm">
                  <Star className="w-4 h-4 text-gold mr-2" />
                  100% Satisfaction Rate
                </div>
                <div className="flex items-center text-cream/80 text-sm">
                  <Star className="w-4 h-4 text-gold mr-2" />
                  24/7 Event Coverage
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-charcoal rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-cream mb-8">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    <label className="block text-cream text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-charcoal-light border-border text-cream focus:border-gold"
                      placeholder="Enter your full name"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.9 }}
                  >
                    <label className="block text-cream text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-charcoal-light border-border text-cream focus:border-gold"
                      placeholder="Enter your email"
                    />
                  </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 1 }}
                  >
                    <label className="block text-cream text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="bg-charcoal-light border-border text-cream focus:border-gold"
                      placeholder="+91 98765 43210"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 1.1 }}
                  >
                    <label className="block text-cream text-sm font-medium mb-2">
                      Event Date
                    </label>
                    <Input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="bg-charcoal-light border-border text-cream focus:border-gold"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.2 }}
                >
                  <label className="block text-cream text-sm font-medium mb-2">
                    Event Type *
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-charcoal-light border border-border rounded-md text-cream focus:border-gold focus:outline-none"
                  >
                    <option value="">Select event type</option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.3 }}
                >
                  <label className="block text-cream text-sm font-medium mb-2">
                    Tell us about your event *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-charcoal-light border-border text-cream focus:border-gold resize-none"
                    placeholder="Share details about your event, venue, guest count, specific requirements, or any questions you have..."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.4 }}
                >
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-gold hover:shadow-gold text-charcoal font-semibold py-3 text-lg transition-elegant"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin mr-2" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-16 text-center"
        >
          <p className="text-cream/60 mb-4">
            Join 500+ couples who trusted us with their special moments
          </p>
          <div className="flex justify-center items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-gold fill-current" />
            ))}
            <span className="text-cream/80 ml-2">4.9/5 rating from our clients</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;