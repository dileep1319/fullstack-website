import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-sage-dark">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover opacity-60 transition-transform duration-1000"
        style={{ 
          backgroundImage: `url('/images/hero-bg.jpg')`,
          backgroundPosition: 'center 40%',
          transform: 'translateZ(0)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/70 via-sage-dark/85 to-background/90"></div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 lg:px-12 py-32 mt-20">
        <div className="max-w-4xl text-left space-y-8 animate-fade-in">
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white leading-tight">
            Dr. Cheryl J. Craig
          </h1>
          
          <div className="space-y-4">
            <p className="text-xl lg:text-2xl text-white/90 font-light">
              Professor & Endowed Chair of Curriculum and Teacher Education
            </p>
            <p className="text-lg lg:text-xl text-white/80">
              Texas A&M University
            </p>
          </div>

          <p className="text-xl lg:text-2xl text-lime-bright font-serif italic max-w-3xl pt-6">
            "Exploring how teachers' stories shape education worldwide."
          </p>

          <div className="pt-8 flex gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              asChild
              size="lg"
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold rounded-full px-10 py-6 text-base shadow-soft hover:shadow-lg transition-all hover:scale-105"
            >
              <Link to="/research">Explore My Work</Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark rounded-full px-10 py-6 text-base shadow-soft hover:shadow-lg transition-all hover:scale-105"
            >
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
