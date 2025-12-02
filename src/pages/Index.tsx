import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AboutSnapshot from "@/components/AboutSnapshot";
import FeaturedWork from "@/components/FeaturedWork";
import GlobalRecognition from "@/components/GlobalRecognition";
import QuoteSection from "@/components/QuoteSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSnapshot />
      <FeaturedWork />
      <GlobalRecognition />
      <QuoteSection />
      <Footer />
    </div>
  );
};

export default Index;
