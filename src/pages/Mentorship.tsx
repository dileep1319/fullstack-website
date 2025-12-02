import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Users,
  GraduationCap,
  Award,
  Globe2,
  Heart,
  ChevronRight,
  TrendingUp,
  BookOpen,
} from "lucide-react";

const Mentorship = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [counters, setCounters] = useState({ students: 0, faculty: 0, continents: 0 });
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const hasAnimated = useRef(false);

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

                  // Animate counters when stats section is visible
                  if (key === "stats" && !hasAnimated.current) {
                    hasAnimated.current = true;
                    animateCounters();
                  }
                }
              });
            },
            { threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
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

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    const targets = { students: 100, faculty: 40, continents: 4 };
    const increments = {
      students: targets.students / steps,
      faculty: targets.faculty / steps,
      continents: targets.continents / steps,
    };

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setCounters({
        students: Math.min(Math.floor(increments.students * currentStep), targets.students),
        faculty: Math.min(Math.floor(increments.faculty * currentStep), targets.faculty),
        continents: Math.min(Math.floor(increments.continents * currentStep), targets.continents),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounters(targets);
      }
    }, stepDuration);
  };

  const scrollToStudents = () => {
    document.getElementById("student-supervision")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sage-dark via-sage-dark/95 to-dark-academic">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.95), rgba(19,36,48,0.92)), radial-gradient(circle at 30% 30%, rgba(201,168,75,0.15), transparent 60%)`,
            backgroundSize: "100% 100%, 100% 100%",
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
            <div className="w-24 h-24 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto mb-10 shadow-soft">
              <Users className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Mentorship & Academic Leadership
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Guiding educators, researchers, and leaders across the world.
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              For over four decades, Dr. Cheryl J. Craig has supported teachers, doctoral scholars, and university faculty in becoming thoughtful, innovative contributors to the field of education.
            </p>
            <Button
              onClick={scrollToStudents}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Student Supervision <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Mentorship Philosophy Snapshot */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["philosophy"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("philosophy")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-6">
                Grounded in Narrative Inquiry, Driven by Human Flourishing
              </h2>
              <p className="text-lg text-sage-medium font-inter leading-relaxed mb-8">
                Dr. Craig mentors through storytelling, professional reflection, and knowledge community building. Her approach supports individuals in understanding who they are becoming as educators and researchers — fostering confidence, scholarship, and leadership.
              </p>
              <div className="border-l-4 border-lime pl-6 py-4 bg-sage-light/20 rounded-r-xl">
                <p className="text-xl font-merriweather italic text-sage-dark leading-relaxed">
                  "We learn and lead by sharing the stories that shape our best-loved selves."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Global Mentorship Impact — Quick Stats */}
      <section id="student-supervision" className="py-24 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["stats"] = el)}
              className={`mb-16 transition-all duration-700 ${
                visibleSections.has("stats")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white mb-4 text-center">
                Global Mentorship Impact
              </h2>
              <p className="text-lg text-white/80 font-inter text-center max-w-3xl mx-auto">
                A legacy of supporting scholars and educators across continents
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-3xl p-8 text-center hover:border-lime transition-all duration-500 hover:shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-8 h-8 text-lime" />
                </div>
                <p className="text-5xl font-merriweather font-bold text-white mb-3">
                  {counters.students}+
                </p>
                <p className="text-base text-white/80 font-inter">
                  Doctoral student dissertations supported
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-3xl p-8 text-center hover:border-lime transition-all duration-500 hover:shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-lime" />
                </div>
                <p className="text-5xl font-merriweather font-bold text-white mb-3">
                  {counters.faculty}+
                </p>
                <p className="text-base text-white/80 font-inter">
                  Mentees now in faculty or leadership roles
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-3xl p-8 text-center hover:border-lime transition-all duration-500 hover:shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-6">
                  <Globe2 className="w-8 h-8 text-lime" />
                </div>
                <p className="text-5xl font-merriweather font-bold text-white mb-3">
                  {counters.continents}
                </p>
                <p className="text-base text-white/80 font-inter">
                  Continents with mentorship reach
                </p>
              </div>
            </div>

            <div className="text-center">
              <Button
                asChild
                variant="outline"
                className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
              >
                <Link to="/mentorship/students">View Student Supervision →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ Faculty Mentorship & Community Leadership */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["faculty"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("faculty")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-6">
                Supporting Faculty Growth & Professional Communities
              </h2>
              <p className="text-lg text-sage-medium font-inter leading-relaxed mb-8 max-w-4xl">
                Dr. Craig leads research networks, coordinates collaborative inquiry groups, and supports emerging faculty through editorial mentorship (e.g., Teaching and Teacher Education journal) and leadership in major associations, including AERA, ISATT, and NSTP.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 bg-sage-light/30 px-4 py-2 rounded-full">
                  <BookOpen className="w-5 h-5 text-lime" />
                  <span className="text-sm font-inter text-sage-dark">Editorial Mentorship</span>
                </div>
                <div className="flex items-center gap-2 bg-sage-light/30 px-4 py-2 rounded-full">
                  <Users className="w-5 h-5 text-lime" />
                  <span className="text-sm font-inter text-sage-dark">Research Networks</span>
                </div>
                <div className="flex items-center gap-2 bg-sage-light/30 px-4 py-2 rounded-full">
                  <Globe2 className="w-5 h-5 text-lime" />
                  <span className="text-sm font-inter text-sage-dark">Global Associations</span>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
              >
                <Link to="/mentorship/leadership">Leadership & Service →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Recognition for Mentorship & Leadership */}
      <section className="py-24 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["recognition"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("recognition")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white mb-8 text-center">
                Honored for Advancing the Next Generation
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-6 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-lime" />
                    </div>
                    <div>
                      <h3 className="text-xl font-merriweather font-bold text-white mb-2">
                        AERA Mentoring Award
                      </h3>
                      <p className="text-sm text-white/80 font-inter">
                        Recognized for exceptional contributions to mentoring doctoral students and emerging scholars in education research.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-6 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center flex-shrink-0">
                      <Globe2 className="w-6 h-6 text-lime" />
                    </div>
                    <div>
                      <h3 className="text-xl font-merriweather font-bold text-white mb-2">
                        ISATT Global Leadership Recognition
                      </h3>
                      <p className="text-sm text-white/80 font-inter">
                        Honored for advancing international teacher education through mentorship and collaborative research networks.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-6 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-lime" />
                    </div>
                    <div>
                      <h3 className="text-xl font-merriweather font-bold text-white mb-2">
                        Advisor to International Programs
                      </h3>
                      <p className="text-sm text-white/80 font-inter">
                        Serves as advisor and mentor to international teacher education programs across multiple continents.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-6 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-lime" />
                    </div>
                    <div>
                      <h3 className="text-xl font-merriweather font-bold text-white mb-2">
                        Doctoral Support Contributions
                      </h3>
                      <p className="text-sm text-white/80 font-inter">
                        Celebrated for major contributions to doctoral student development and successful dissertation completion.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  <Link to="/awards/honors">See Mentorship Honors →</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ Closing Encouragement Block */}
      <section className="py-24 bg-gradient-to-br from-gold/10 via-lime/5 to-gold/10 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(90deg, rgba(201,168,75,0.3) 1px, transparent 1px)",
            backgroundSize: "160px 100%",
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
              <p className="text-xl lg:text-2xl text-sage-dark mb-8 leading-relaxed font-inter">
                Dr. Craig continues to champion inclusive, caring, and research-informed mentorship that strengthens teaching and scholarship worldwide.
              </p>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/mentorship/students">Explore Student Supervision →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Mentorship;

