import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AboutSnapshot = () => {
  return (
    <section id="about-snapshot" className="py-24 bg-sage-dark">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-12 items-center">
            {/* Portrait */}
            <div className="mx-auto md:mx-0 animate-scale-in">
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-lime/30 shadow-card hover:scale-110 hover:border-lime transition-all duration-500">
                <img 
                  src="/images/portrait1.png" 
                  alt="Dr. Cheryl J. Craig"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-6 animate-fade-in text-center md:text-left">
              <p className="text-lg lg:text-xl text-white/80 leading-relaxed">
                Dr. Cheryl J. Craig is a leading scholar in narrative inquiry, teacher education, and curriculum theory. 
                Her work bridges continents and connects research with the lived realities of educators.
              </p>
              <p className="text-lg lg:text-xl text-white/70 leading-relaxed">
                With over three decades of scholarship, she has mentored hundreds of graduate students and shaped 
                educational policy and practice worldwide.
              </p>
              
              <div className="pt-4">
                <Button 
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark rounded-full px-8 py-6 transition-all"
                >
                  <Link to="/about">Read Full Bio →</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSnapshot;
