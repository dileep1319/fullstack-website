import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Globe, Award, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const Research = () => {
  const scrollToNext = () => {
    document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover opacity-60"
          style={{ 
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/70 via-sage-dark/85 to-sage-dark/90" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-12">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-white mb-4">
              Dr. Cheryl J. Craig
            </h1>
            <p className="text-lg lg:text-xl text-white/90 font-light mb-2">
              Professor & Endowed Chair of Curriculum and Teacher Education
            </p>
            <p className="text-base lg:text-lg text-white/80 mb-8">
              Texas A&M University
            </p>
            
            <p className="text-lg lg:text-xl text-lime-bright font-serif italic mb-8">
              "Exploring how teachers' lived stories shape the world of education."
            </p>
            
            <Button 
              onClick={scrollToNext}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
            >
              Learn More →
            </Button>
          </div>
        </div>
      </section>

      {/* Core Research Philosophy */}
      <section id="philosophy" className="py-24 bg-gradient-to-br from-white via-sage-light/30 to-lime/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,162,147,0.08),transparent_50%)]" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl lg:text-4xl font-serif text-lime mb-8">
              Research Philosophy
            </h2>
            
            <div className="space-y-6 text-lg text-sage-dark leading-relaxed">
              <p>
                Dr. Craig's research bridges narrative inquiry, teacher education, and curriculum theory. 
                She investigates how teachers' lived experiences and school contexts shape professional knowledge, 
                identity, and educational reform.
              </p>
              
              <p>
                Her conceptual frameworks, <span className="font-semibold text-sage-dark">Knowledge Communities</span>, 
                <span className="font-semibold text-sage-dark"> Story Constellations</span>, and 
                <span className="font-semibold text-sage-dark"> Teacher-as-Curriculum-Maker</span> have redefined 
                how qualitative research and teacher learning are understood globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-medium to-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-serif text-lime-bright mb-12 text-center">
              Global Reach & Impact
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 border border-lime/30 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 animate-slide-up">
                <div className="w-16 h-16 bg-lime/20 rounded-xl flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-lime-bright" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">95+</h3>
                <p className="text-white/80">International Keynotes</p>
              </div>
              
              <div className="bg-white/10 border border-lime/30 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <div className="w-16 h-16 bg-lime/20 rounded-xl flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-lime-bright" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Top 2%</h3>
                <p className="text-white/80">Researchers Worldwide (ScholarGPS 2024)</p>
              </div>
              
              <div className="bg-white/10 border border-lime/30 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 animate-slide-up" style={{ animationDelay: '200ms' }}>
                <div className="w-16 h-16 bg-lime/20 rounded-xl flex items-center justify-center mb-6">
                  <BookOpen className="w-8 h-8 text-lime-bright" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">6 Languages</h3>
                <p className="text-white/80">Work Translated & Published in 25+ Countries</p>
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-white/80 text-center leading-relaxed">
                Through global collaborations, keynote addresses, and visiting scholar appointments, 
                Dr. Craig's scholarship influences teacher education and curriculum research across continents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Highlights */}
      <section className="py-24 bg-gradient-to-br from-lime/5 via-white to-sage-light/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(183,201,66,0.08),transparent_50%)]" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-serif text-lime mb-12 text-center">
              Research Highlights
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-sage-light/50 border border-sage-dark/10 rounded-2xl p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-2 animate-fade-in">
                <div className="text-4xl mb-4">🧩</div>
                <h3 className="text-2xl font-serif font-bold text-sage-dark mb-4">
                  Narrative Inquiry
                </h3>
                <p className="text-sage-dark/80 leading-relaxed">
                  Pioneered Story Constellations to represent teachers' lived experiences.
                </p>
              </div>
              
              <div className="bg-sage-light/50 border border-sage-dark/10 rounded-2xl p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-2 animate-fade-in" style={{ animationDelay: '100ms' }}>
                <div className="text-4xl mb-4">📖</div>
                <h3 className="text-2xl font-serif font-bold text-sage-dark mb-4">
                  Curriculum Making
                </h3>
                <p className="text-sage-dark/80 leading-relaxed">
                  Developed the Teacher-as-Curriculum-Maker model, now integral to educational reform.
                </p>
              </div>
              
              <div className="bg-sage-light/50 border border-sage-dark/10 rounded-2xl p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-2 animate-fade-in" style={{ animationDelay: '200ms' }}>
                <div className="text-4xl mb-4">🧑‍🏫</div>
                <h3 className="text-2xl font-serif font-bold text-sage-dark mb-4">
                  Knowledge Communities
                </h3>
                <p className="text-sage-dark/80 leading-relaxed">
                  Created collaborative spaces where educators learn through shared story and reflection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Exploring CTA */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-medium to-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-serif text-lime-bright mb-6">
              Continue Exploring
            </h2>
            
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              Discover Dr. Craig's work across publications, books, and collaborations that continue 
              to shape the global field of narrative inquiry and teacher education.
            </p>
            
            <Link to="/research/journal-articles">
              <Button 
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg transition-all duration-300 hover:scale-105"
              >
                Explore Research Areas →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Research;
