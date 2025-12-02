import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, Users, Lightbulb, Globe } from "lucide-react";

const ResearchAreas = () => {
  const researchAreas = [
    {
      icon: BookOpen,
      title: "Narrative Inquiry",
      description: "Pioneering research on how teachers' life stories shape educational practice and curriculum development through qualitative storytelling methods.",
      highlights: ["Story Constellations", "Teacher Narratives", "Lived Experience Research"]
    },
    {
      icon: Users,
      title: "Teacher Education",
      description: "Transforming how teachers are educated and developed through reflective practice, professional learning communities, and authentic collaboration.",
      highlights: ["Professional Development", "Teacher Learning", "Educational Reform"]
    },
    {
      icon: Lightbulb,
      title: "Curriculum Theory",
      description: "Developing innovative frameworks where teachers are positioned as curriculum makers, actively shaping educational experiences and outcomes.",
      highlights: ["Teacher-as-Curriculum-Maker", "Curriculum Design", "Knowledge Communities"]
    },
    {
      icon: Globe,
      title: "Global Perspectives",
      description: "Exploring how educational practices and research resonate across international contexts, fostering collaborative learning worldwide.",
      highlights: ["International Collaboration", "Cross-Cultural Research", "Global Impact"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        <div
          className="absolute inset-0 bg-cover opacity-60"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/70 via-sage-dark/85 to-sage-dark/90" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-12">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Research Areas
            </h1>
            <p className="text-lg lg:text-xl text-white/90 font-light">
              Exploring the intersections of narrative inquiry, teacher education, and curriculum innovation
            </p>
          </div>
        </div>
      </section>

      {/* Research Areas Grid */}
      <section className="py-24 bg-gradient-to-br from-white via-sage-light/20 to-lime/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,162,147,0.08),transparent_50%)]" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {researchAreas.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-sage-dark/10 rounded-2xl p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-2 animate-slide-up"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="w-16 h-16 bg-lime/20 rounded-xl flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-lime" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-sage-dark mb-3">
                      {area.title}
                    </h3>
                    <p className="text-sage-dark/80 leading-relaxed mb-6">
                      {area.description}
                    </p>
                    <div className="space-y-2">
                      {area.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-lime mt-2 flex-shrink-0" />
                          <span className="text-sm font-medium text-sage-dark">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interconnections */}
            <div className="mt-20 bg-gradient-to-br from-lime/10 to-sage-light/30 border border-lime/20 rounded-2xl p-12">
              <h2 className="text-3xl font-serif font-bold text-sage-dark mb-6 text-center">
                Interconnected Scholarship
              </h2>
              <p className="text-lg text-sage-dark/90 leading-relaxed text-center max-w-4xl mx-auto">
                Dr. Craig's research areas are deeply interconnected. Narrative inquiry provides the methodological
                foundation for understanding how teachers learn and develop professionally. This knowledge directly
                informs curriculum theory and teacher education frameworks, while global perspectives ensure that
                these insights resonate across diverse educational contexts and cultures worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Concepts */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-medium to-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-serif text-lime-bright mb-12 text-center">
              Foundational Concepts
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 border border-lime/30 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 animate-fade-in">
                <h3 className="text-xl font-serif font-bold text-lime-bright mb-3">
                  Story Constellations
                </h3>
                <p className="text-white/80 leading-relaxed">
                  A narrative framework that maps the complex, multifaceted dimensions of teachers' lived experiences
                  and professional knowledge across time and contexts.
                </p>
              </div>

              <div className="bg-white/10 border border-lime/30 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 animate-fade-in" style={{ animationDelay: '100ms' }}>
                <h3 className="text-xl font-serif font-bold text-lime-bright mb-3">
                  Knowledge Communities
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Collaborative spaces where educators engage in reflective dialogue, share narratives, and co-construct
                  professional knowledge through authentic learning experiences.
                </p>
              </div>

              <div className="bg-white/10 border border-lime/30 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 animate-fade-in" style={{ animationDelay: '200ms' }}>
                <h3 className="text-xl font-serif font-bold text-lime-bright mb-3">
                  Teacher-as-Curriculum-Maker
                </h3>
                <p className="text-white/80 leading-relaxed">
                  A paradigm shift positioning teachers as active agents in curriculum design rather than mere implementers,
                  honoring their professional expertise and autonomy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ResearchAreas;
