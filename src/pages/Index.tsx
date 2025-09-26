import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PortfolioGallery from "@/components/PortfolioGallery";
import MyWorkSection from "@/components/MyWorkSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import InstagramSection from "@/components/InstagramSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <PortfolioGallery />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <InstagramSection />
      <Footer />
      {/* <MyWorkSection /> */}
    </div>
  );
};

export default Index;
