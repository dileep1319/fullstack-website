import { BookText, Users2, Lightbulb, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ResearchAreasSection = () => {
  const areas = [
    {
      icon: BookText,
      title: "Narrative Inquiry",
      description: "Pioneering methodological contributions in narrative research, story constellations, and serial interpretation for understanding teachers' lived experiences.",
    },
    {
      icon: Users2,
      title: "Knowledge Communities",
      description: "Developing frameworks where preservice and in-service teachers engage in critical reflection and reconstruct understandings of teaching practice.",
    },
    {
      icon: Lightbulb,
      title: "Curriculum Studies",
      description: "Exploring teachers as curriculum makers and how their sense of the best-loved self becomes revealed in the dailiness of active teaching.",
    },
    {
      icon: Globe,
      title: "International Collaboration",
      description: "Leading cross-cultural partnerships examining teacher induction, STEM education, and policy responses across global contexts.",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-gold/20 text-gold border border-gold/30 rounded-full text-sm font-medium mb-4">
            RESEARCH FOCUS
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Areas of <span className="text-gold italic">Expertise</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="group bg-surface border border-border rounded-2xl p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{area.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{area.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button 
            asChild
            size="lg"
            className="bg-sage hover:bg-sage/90 text-foreground font-semibold"
          >
            <Link to="/research">Explore Full Research Portfolio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ResearchAreasSection;
