import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Award,
  Trophy,
  GraduationCap,
  Building,
  Globe2,
  BookOpen,
  Users,
  TrendingUp,
  Star,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const HonorsRecognitions = () => {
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

  const institutionalHonors = [
    {
      title: "Professor & Houston Endowment Endowed Chair of Urban Education",
      institution: "Texas A&M University",
      period: "2016 – present",
      icon: GraduationCap,
    },
    {
      title: "Former Professor & Program Coordinator",
      institution: "University of Houston",
      period: "2000 – 2016",
      icon: Building,
    },
    {
      title: "Clinical Professor & Senior Research Scientist",
      institution: "Rice University",
      period: "1997 – 2000",
      icon: Building,
    },
    {
      title: "Named Fellow",
      institution: "Texas A&M University College of Education and Human Development",
      period: "Current",
      icon: Star,
    },
  ];

  const leadershipRecognition = [
    {
      role: "President",
      organization: "International Study Association on Teachers and Teaching (ISATT)",
      period: "2021 – present",
      icon: Globe2,
      type: "international",
    },
    {
      role: "Founding Director",
      organization: "Collaborative for Innovation in Teacher Education (CITE) at Texas A&M University",
      period: "Current",
      icon: Building,
      type: "institutional",
    },
    {
      role: "Founding Editor",
      organization: "Emerald Book Series on Narrative Inquiry in Education",
      period: "Current",
      icon: BookOpen,
      type: "editorial",
    },
    {
      role: "Co-Editor-in-Chief",
      organization: "Teaching and Teacher Education (Elsevier)",
      period: "Current",
      icon: BookOpen,
      type: "editorial",
    },
    {
      role: "Editorial Board Member",
      organization: "American Educational Research Journal and multiple international journals",
      period: "Ongoing",
      icon: BookOpen,
      type: "editorial",
    },
    {
      role: "Keynote Speaker",
      organization: "ISATT 40th Anniversary Conference (2023), AERA Legacy Session (2021)",
      period: "2021, 2023",
      icon: Award,
      type: "recognition",
    },
  ];

  const scholarlyMetrics = [
    {
      icon: TrendingUp,
      emoji: "📊",
      title: "Ranked among the Top 2% of Researchers Worldwide",
      organization: "ScholarGPS, 2024",
    },
    {
      icon: Star,
      emoji: "🧩",
      title: "Top 1% for Research Productivity in Teacher Education",
      organization: "ScholarGPS, 2024",
    },
    {
      icon: Globe2,
      emoji: "🌐",
      title: "Work cited in over 300 publications across 25+ countries",
      organization: "Global Research Impact",
    },
  ];

  const careerMilestones = [
    {
      year: "2021",
      title: "AERA Legacy Award & Exemplary Research Award",
      organization: "American Educational Research Association",
      icon: Trophy,
    },
    {
      year: "2023",
      title: "ISATT Outstanding Research Award",
      organization: "International Study Association on Teachers and Teaching",
      icon: Award,
    },
    {
      year: "Multiple Years",
      title: "Outstanding Publication Awards (×4)",
      organization: "American Educational Research Association",
      icon: BookOpen,
    },
    {
      year: "2023",
      title: "Featured Author",
      organization: "ISATT 40th Anniversary Yearbook",
      icon: Star,
    },
    {
      year: "2022",
      title: "Spotlight on Women in Research",
      organization: "Emerald Publishing",
      icon: Sparkles,
    },
    {
      year: "Recognition",
      title: "Narrative Inquiry Pioneer",
      organization: "Recognized by international editorial boards and conferences",
      icon: Globe2,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        {/* Background with gold confetti/laurels pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.98), rgba(14,25,40,0.95)), radial-gradient(circle at 20% 30%, rgba(201,168,75,0.15), transparent 50%), radial-gradient(circle at 80% 70%, rgba(201,168,75,0.12), transparent 45%), repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(201,168,75,0.03) 2px, rgba(201,168,75,0.03) 4px)`,
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 20px 20px",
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
              <Award className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Honors & <span className="text-lime italic">Recognitions</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Celebrating Excellence in Scholarship and Leadership
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Over her distinguished career, Dr. Cheryl J. Craig has been honored for her pioneering contributions to narrative inquiry, teacher education, and curriculum theory by leading universities and international research associations.
            </p>
          </div>
        </div>
      </section>

      {/* 2️⃣ Institutional Honors & Academic Titles */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["institutional-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("institutional-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <GraduationCap className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Institutional Honors & Academic Titles
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Distinguished positions and academic honors recognizing Dr. Craig's scholarly excellence and leadership.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {institutionalHonors.map((honor, index) => {
                const Icon = honor.icon;
                return (
                  <div
                    key={honor.title}
                    ref={(el) => (sectionRefs.current[`institutional-${index}`] = el)}
                    className={`relative bg-white border-l-4 border-lime/50 border-2 border-sage-light rounded-3xl p-8 transition-all duration-500 hover:border-lime hover:shadow-card ${
                      visibleSections.has(`institutional-${index}`)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-lime/10 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-lime" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter">
                          {honor.period}
                        </span>
                        <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-2 mt-2 leading-tight">
                          {honor.title}
                        </h3>
                        <p className="text-sm font-semibold text-gold font-inter">
                          {honor.institution}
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

      {/* 3️⃣ Leadership & Global Recognition */}
      <section className="py-24 bg-gradient-to-br from-sage-light via-white to-sage-light/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["leadership-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("leadership-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Globe2 className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Leadership & Global Recognition
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                International leadership roles and global recognition of Dr. Craig's contributions to educational research.
              </p>
            </div>

            <div className="space-y-6">
              {leadershipRecognition.map((item, index) => {
                const Icon = item.icon;
                const slideDirection = index % 2 === 0 ? "translate-x-0" : "-translate-x-0";
                return (
                  <div
                    key={`${item.role}-${item.organization}`}
                    ref={(el) => (sectionRefs.current[`leadership-${index}`] = el)}
                    className={`bg-white/80 backdrop-blur-sm border-2 border-sage-light rounded-3xl p-6 transition-all duration-500 hover:border-lime hover:shadow-card ${
                      visibleSections.has(`leadership-${index}`)
                        ? "opacity-100 translate-x-0"
                        : `opacity-0 ${index % 2 === 0 ? "-translate-x-8" : "translate-x-8"}`
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-lime/10 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-lime" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter">
                            {item.period}
                          </span>
                          {item.type === "international" && (
                            <span className="text-lg" aria-label="International">🌍</span>
                          )}
                          {item.type === "institutional" && (
                            <span className="text-lg" aria-label="Institutional">🏛️</span>
                          )}
                        </div>
                        <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-2 leading-tight">
                          {item.role}
                        </h3>
                        <p className="text-sm text-sage-medium font-inter leading-relaxed">
                          {item.organization}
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

      {/* 4️⃣ Scholarly Recognition Metrics */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["metrics-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("metrics-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <TrendingUp className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Scholarly Recognition Metrics
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Quantitative measures of Dr. Craig's global research impact and scholarly productivity.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {scholarlyMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.title}
                    ref={(el) => (sectionRefs.current[`metric-${index}`] = el)}
                    className={`bg-gradient-to-br from-sage-light/50 via-white to-sage-light/30 border-2 border-gold/20 rounded-3xl p-8 transition-all duration-500 hover:border-lime hover:shadow-[0_0_30px_rgba(201,168,75,0.15)] hover:-translate-y-2 ${
                      visibleSections.has(`metric-${index}`)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-2xl bg-lime/10 flex items-center justify-center mb-4">
                        <Icon className="w-8 h-8 text-lime" />
                      </div>
                      <span className="text-4xl mb-3" aria-hidden>
                        {metric.emoji}
                      </span>
                      <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-3 leading-tight">
                        {metric.title}
                      </h3>
                      <p className="text-sm text-sage-medium font-inter">
                        {metric.organization}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Career Milestones & Featured Honors */}
      <section className="py-24 bg-gradient-to-br from-sage-light via-white to-sage-light/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["milestones-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("milestones-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Trophy className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Career Milestones & Featured Honors
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Key honors and recognitions marking significant achievements throughout Dr. Craig's distinguished career.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerMilestones.map((milestone, index) => {
                const Icon = milestone.icon;
                return (
                  <div
                    key={milestone.title}
                    ref={(el) => (sectionRefs.current[`milestone-${index}`] = el)}
                    className={`bg-white border-2 border-sage-light rounded-3xl p-6 transition-all duration-500 hover:border-lime hover:shadow-card hover:-translate-y-2 ${
                      visibleSections.has(`milestone-${index}`)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-lime" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter">
                          {milestone.year}
                        </span>
                        <span className="ml-2 text-xl" aria-label="Award">🏆</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2 leading-tight">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-sage-medium font-inter">
                      {milestone.organization}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ Closing Reflection Section */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-dark-academic/90 to-sage-dark/95 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(201,168,75,0.3), transparent 70%)`,
          }}
        />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div
              ref={(el) => (sectionRefs.current["closing"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("closing")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed font-inter">
                Across her career, Dr. Craig has earned global recognition for her leadership, scholarship, and mentorship in teacher education and narrative inquiry — inspiring generations of educators around the world.
              </p>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/contact">Explore Mentorship & Supervision →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HonorsRecognitions;











