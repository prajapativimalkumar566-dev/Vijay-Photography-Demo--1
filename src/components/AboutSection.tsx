import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Camera, Edit3, Users, Award, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import photographer from "@/assets/photographer.jpg";

const AboutSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const roles = [
    {
      icon: Camera,
      title: "Lead Photographer",
      description: "Capturing moments with artistic vision and technical expertise",
      skills: ["Wedding Photography", "Portrait Sessions", "Event Coverage"],
    },
    {
      icon: Edit3,
      title: "Photo Editor",
      description: "Crafting visual stories through post-production magic",
      skills: ["Color Grading", "Retouching", "Creative Enhancement"],
    },
    {
      icon: Users,
      title: "Creative Director",
      description: "Orchestrating perfect moments and coordinating teams",
      skills: ["Team Management", "Creative Planning", "Client Relations"],
    },
  ];

  const achievements = [
    { icon: Award, number: "15+", label: "Awards Won" },
    { icon: Heart, number: "500+", label: "Happy Couples" },
    { icon: Star, number: "4.9", label: "Average Rating" },
    { icon: Camera, number: "50K+", label: "Photos Delivered" },
  ];

  return (
    <section id="about" ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-2 bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6"
            >
              About Vijay Photography
            </motion.span>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
              Crafting
              <span className="block">Visual Stories</span>
              With Passion
            </h2>
            <p className="text-xl font-light text-muted-foreground mb-8 leading-relaxed">
              With over 5 years of experience in luxury wedding photography, I specialize
              in capturing the essence of Indian celebrations. My approach blends traditional
              artistry with contemporary techniques to create timeless memories.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg text-foreground mb-1">Passion for Perfection</h3>
                  <p className="text-muted-foreground font-light">Every shot is crafted with meticulous attention to detail and artistic vision.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg text-foreground mb-1">Cultural Understanding</h3>
                  <p className="text-muted-foreground font-light">Deep appreciation for Indian traditions and ceremonies ensures authentic storytelling.</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gold/10 rounded-full mb-3">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <div className="text-2xl font-bold text-gold mb-1">{achievement.number}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button
                size="lg"
                className="border border-gold bg-white hover:text-white 
                text-gold font-semibold px-8 py-4"
              >
                Let's Create Magic Together
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Image and Roles */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Photographer Image */}
            <div className="relative mb-12">
              <motion.div
                className="relative overflow-hidden rounded-2xl shadow-elegant"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={photographer}
                  alt="Vijay - Professional Photographer"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  className="absolute top-6 right-6 bg-gold-light backdrop-blur-sm text-black px-4 py-2 rounded-full text-sm font-semibold"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1 }}
                >
                  5+ Years Experience
                </motion.div>
              </motion.div>
            </div>

            {/* Roles */}
            <div className="space-y-6">
              {roles.map((role, index) => {
                const Icon = role.icon;
                return (
                  <motion.div
                    key={role.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                    className="bg-card p-6 rounded-xl border border-border hover:border-gold/30 transition-elegant group"
                    whileHover={{ y: -4 }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-smooth">
                        <Icon className="w-6 h-6 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-2">{role.title}</h3>
                        <p className="text-muted-foreground mb-3">{role.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {role.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 bg-gold/10 text-gold text-xs rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;