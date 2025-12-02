import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Trophy, Medal, Star, Award, ChevronDown, GraduationCap, TrendingUp } from "lucide-react";

const MajorCareerAwards = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const timeoutId = setTimeout(() => {
      Object.keys(sectionRefs.current).forEach((key) => {
        const element = sectionRefs.current[key];
        if (element) {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  setVisibleSections((prev) => {
                    const newSet = new Set(prev);
                    newSet.add(key);
                    return newSet;
                  });
                }
              });
            },
            { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
          );
          observer.observe(element);
          observers.push(observer);
        }
      });
    }, 200);

    return () => {
      clearTimeout(timeoutId);
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const scrollToAwards = () => {
    document.getElementById("featured-awards")?.scrollIntoView({ behavior: "smooth" });
  };

  const featuredAwards = [
    {
      year: "2021",
      title: "AERA Division K Legacy Award",
      organization: "American Educational Research Association",
      description:
        "Awarded for lifetime contributions to the study of teaching and teacher education, recognizing Dr. Craig's profound impact on educational research.",
      icon: Trophy,
      emoji: "🏆",
    },
    {
      year: "2021",
      title: "AERA Division K Exemplary Research Award",
      organization: "American Educational Research Association",
      description:
        "Recognized for sustained, high-impact scholarship advancing narrative inquiry and curriculum making in teacher education.",
      icon: Medal,
      emoji: "🏅",
    },
    {
      year: "2020",
      title: "AERA Division B Lifetime Achievement Award",
      organization: "American Educational Research Association",
      description:
        "Honors distinguished contributions to curriculum studies, theory, and research over a career spanning four decades.",
      icon: Star,
      emoji: "🥇",
    },
    {
      year: "2023",
      title: "ISATT Outstanding Research Award",
      organization: "International Study Association on Teachers and Teaching",
      description:
        "Awarded for exceptional contributions to global teacher education and advancing narrative inquiry methodologies internationally.",
      icon: GraduationCap,
      emoji: "🎓",
    },
    {
      year: "2022",
      title: "Janusz Korczak Award for Educational Excellence",
      organization: "International Recognition",
      description:
        "For advancing educational humanism and narrative-based approaches to learning, honoring commitment to teachers' lived experiences.",
      icon: Award,
      emoji: "💫",
    },
    {
      year: "2024",
      title: "ScholarGPS Global Ranking – Top 2% of Researchers",
      organization: "ScholarGPS",
      description:
        "Ranked among the top 2% globally in Education; top 1% for productivity, reflecting exceptional scholarly impact and influence.",
      icon: TrendingUp,
      emoji: "📊",
    },
  ];

  const additionalRecognitions = [
    {
      year: "2015",
      title: "AERA Division K Mid-Career Award",
      organization: "American Educational Research Association",
    },
    {
      year: "Multiple Years",
      title: "AERA Division B Outstanding Publication Award",
      organization: "American Educational Research Association",
    },
    {
      year: "2022",
      title: "ISATT Distinguished Service Award",
      organization: "International Study Association on Teachers and Teaching",
    },
    {
      year: "Various",
      title: "University of Houston Research Excellence Award",
      organization: "University of Houston",
    },
    {
      year: "Various",
      title: "Texas A&M Distinguished Faculty Award",
      organization: "Texas A&M University",
    },
    {
      year: "Multiple Years",
      title: "Emerald Literati Outstanding Author Contribution Award",
      organization: "Emerald Publishing",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        {/* Background with gold glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.98), rgba(19,36,48,0.95)), radial-gradient(circle at 30% 40%, rgba(201,168,75,0.2), transparent 60%), radial-gradient(circle at 70% 60%, rgba(201,168,75,0.15), transparent 50%)`,
            backgroundSize: "100% 100%, 100% 100%, 100% 100%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/95 via-sage-dark/98 to-sage-dark" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-10 shadow-soft">
              <Trophy className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Major Career <span className="text-lime italic">Awards</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Celebrating Excellence in Educational Research & Leadership
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Cheryl J. Craig's career spans four decades of groundbreaking work in narrative inquiry, curriculum theory, and teacher education. Her distinguished awards reflect her profound impact on educational research globally.
            </p>
            <Button
              onClick={scrollToAwards}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              View Recognitions <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Featured Awards (Top Honors) */}
      <section id="featured-awards" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["awards-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("awards-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Trophy className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Field-Defining Distinctions
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                The most prestigious honors recognizing Dr. Craig's lifetime contributions to educational research, narrative inquiry, and teacher education.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredAwards.map((award, index) => {
                const Icon = award.icon;
                return (
                  <div
                    key={award.title}
                    ref={(el) => (sectionRefs.current[`award-${index}`] = el)}
                    className={`bg-white border-2 border-gold/30 rounded-3xl p-8 transition-all duration-500 hover:border-lime hover:shadow-[0_0_30px_rgba(201,168,75,0.15)] hover:-translate-y-2 ${
                      visibleSections.has(`award-${index}`) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-lime/10 flex items-center justify-center">
                          <Icon className="w-8 h-8 text-lime" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl" aria-hidden>
                            {award.emoji}
                          </span>
                          <span className="text-sm font-semibold uppercase tracking-wider text-lime font-inter">
                            {award.year}
                          </span>
                        </div>
                        <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-3 leading-tight">
                          {award.title}
                        </h3>
                        <p className="text-sm font-semibold text-gold mb-4 font-inter">
                          {award.organization}
                        </p>
                        <p className="text-sm text-sage-medium font-inter leading-relaxed">
                          {award.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Additional Recognitions */}
      <section className="py-24 bg-gradient-to-br from-sage-light via-white to-sage-light/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["recognitions-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("recognitions-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Star className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Additional International Honors
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Further recognition of Dr. Craig's sustained excellence in research, publication, and service to the field.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {additionalRecognitions.map((recognition, index) => (
                <div
                  key={recognition.title}
                  ref={(el) => (sectionRefs.current[`recognition-${index}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-2xl p-6 transition-all duration-500 hover:border-lime hover:shadow-[0_0_20px_rgba(201,168,75,0.1)] hover:scale-[1.03] ${
                    visibleSections.has(`recognition-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <div className="mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter">
                      {recognition.year}
                    </span>
                  </div>
                  <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2 leading-tight">
                    {recognition.title}
                  </h3>
                  <p className="text-sm text-sage-medium font-inter">
                    {recognition.organization}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ Impact Statement Section */}
      <section className="py-24 bg-sage-dark text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20 L80 20 L80 80 L20 80 Z' fill='none' stroke='%23C9A84B' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/90 via-sage-dark/95 to-sage-dark" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div
              ref={(el) => (sectionRefs.current["impact"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("impact") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-xl lg:text-2xl text-white/90 mb-6 leading-relaxed font-inter">
                Dr. Craig's award-winning scholarship continues to shape how researchers and educators understand the personal and professional landscapes of teaching.
              </p>
              <p className="text-lg text-white/80 leading-relaxed font-inter">
                Her recognitions honor not only individual achievement but also her collaborative contributions to the global field of education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Closing CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div
              ref={(el) => (sectionRefs.current["cta"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("cta") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-6">
                Explore the Broader Impact of Dr. Craig's Work
              </h2>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/awards/honors">View Honors & Recognition →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MajorCareerAwards;











