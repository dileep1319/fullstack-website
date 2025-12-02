import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Trophy, Medal, Star } from "lucide-react";

const Awards = () => {
  const majorAwards = [
    {
      year: "2023",
      title: "AERA Fellow",
      organization: "American Educational Research Association",
      description: "Recognized for distinguished contributions to educational research",
      icon: Trophy,
    },
    {
      year: "2023",
      title: "U.K. Literati Society of Excellence Award",
      organization: "Emerald Publishing",
      description: "For inventive use of research tools in narrative inquiry",
      icon: Award,
    },
    {
      year: "Current",
      title: "Endowed Chair in Urban Education",
      organization: "Texas A&M University",
      description: "Prestigious endowed position recognizing scholarly excellence",
      icon: Medal,
    },
    {
      year: "Current",
      title: "Chair, International Study Association on Teachers and Teaching (ISATT)",
      organization: "ISATT",
      description: "Leading international organization for teacher education research",
      icon: Star,
    },
  ];

  const leadershipRoles = [
    {
      years: "2021-Present",
      role: "Co-Editor",
      organization: "Journal of Teacher Education",
    },
    {
      years: "2021-Present",
      role: "Acting Dean",
      organization: "Invisible College",
    },
    {
      years: "2023-Present",
      role: "Editor",
      organization: "Frontiers of Education",
    },
    {
      years: "2019-Present",
      role: "Chair",
      organization: "International Study Association on Teachers and Teaching",
    },
    {
      years: "2018-2021",
      role: "Chair",
      organization: "Lives of Teachers SIG, AERA",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-primary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="w-20 h-20 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-gold" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Awards & <span className="text-gold italic">Honors</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Recognition for distinguished contributions to educational research and teacher education
            </p>
          </div>
        </div>
      </section>

      {/* Major Awards */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Major <span className="text-gold italic">Awards</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {majorAwards.map((award, index) => {
                const Icon = award.icon;
                return (
                  <div
                    key={index}
                    className="bg-surface border border-border rounded-2xl p-8 hover:shadow-gold transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-xl bg-gold/10 flex items-center justify-center">
                          <Icon className="w-8 h-8 text-gold" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-sage font-medium mb-2">{award.year}</div>
                        <h3 className="text-2xl font-bold text-foreground mb-3">{award.title}</h3>
                        <p className="text-gold mb-3">{award.organization}</p>
                        <p className="text-muted-foreground">{award.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Positions */}
      <section className="py-24 bg-surface-elevated">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Leadership <span className="text-gold italic">Positions</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leadershipRoles.map((role, index) => (
                <div
                  key={index}
                  className="bg-surface border border-border rounded-xl p-6 hover:shadow-elegant transition-all animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="text-sm text-sage font-medium mb-2">{role.years}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{role.role}</h3>
                  <p className="text-sm text-muted-foreground">{role.organization}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Research Impact */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gold/10 to-sage/10 border border-gold/20 rounded-2xl p-12 text-center">
              <h2 className="text-3xl font-bold text-foreground mb-6">Research Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                  <div className="text-5xl font-bold text-gold mb-2">$14M+</div>
                  <div className="text-muted-foreground">Research Funding</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-gold mb-2">100+</div>
                  <div className="text-muted-foreground">Publications</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-gold mb-2">30+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </div>
              </div>
              <p className="text-lg text-muted-foreground">
                Internationally recognized for pioneering contributions to narrative inquiry and teacher education
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Awards;
