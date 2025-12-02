import { Button } from "@/components/ui/button";
import { Award, BookOpen, Mic } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedWork = () => {
  const featured = [
    {
      icon: Award,
      type: "Award",
      title: "AERA Legacy & Exemplary Research Awards",
      description: "Recognized for outstanding contributions to narrative inquiry (2021)",
      link: "/awards/major"
    },
    {
      icon: BookOpen,
      type: "Publication",
      title: "Curriculum Making and the Best-Loved Self",
      description: "Groundbreaking work in teacher identity and curriculum studies (2020)",
      link: "/research/publications/books-authored"
    },
    {
      icon: Mic,
      type: "Keynote",
      title: "Narrative Inquiry in Teacher Education",
      description: "International keynote address in Singapore (2023)",
      link: "/speaking/keynotes"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-sage-dark mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-sage-dark/70 max-w-2xl mx-auto">
              Highlights from a distinguished career spanning research, teaching, and global engagement
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="group bg-sage-dark/5 backdrop-blur-sm border border-sage-dark/10 rounded-2xl p-8 hover:border-lime/50 hover:shadow-[0_0_30px_rgba(201,168,75,0.15)] transition-all duration-500 hover:-translate-y-2 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 rounded-full bg-lime/10 flex items-center justify-center group-hover:bg-lime/20 transition-colors">
                      <Icon className="w-7 h-7 text-lime" />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm text-lime font-medium uppercase tracking-wide">
                      {item.type}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-sage-dark group-hover:text-lime transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sage-dark/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <Button 
              asChild
              size="lg"
              className="bg-transparent border-2 border-sage-dark/20 text-sage-dark hover:border-lime hover:bg-lime/10 rounded-full px-8 py-6 transition-all"
            >
              <Link to="/research">View All Publications →</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
