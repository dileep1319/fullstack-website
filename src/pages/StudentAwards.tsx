import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Trophy, Medal, Award, GraduationCap, Users, ChevronDown, Star, Sparkles } from "lucide-react";

const StudentAwards = () => {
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

  const recentMajorAwards = [
    {
      year: "2025",
      title: "AERA Outstanding Dissertation Award",
      recipient: "Chelsea Cole, Ph.D. Advisee",
      location: "Denver, CO",
      emoji: "🏆",
      icon: Trophy,
    },
    {
      year: "2025",
      title: "AATC Outstanding Dissertation Award",
      recipient: "Chelsea Cole, Ph.D. Advisee",
      location: "",
      emoji: "🏆",
      icon: Trophy,
    },
    {
      year: "2025",
      title: "Distinguished Honor Guard",
      recipient: "HyeSeung Lee, Ph.D. Graduate Advisee",
      location: "",
      emoji: "🏅",
      icon: Medal,
    },
    {
      year: "2024",
      title: "Distinguished Honor Guard",
      recipient: "Puskar Joshi, Ph.D. Advisee",
      location: "",
      emoji: "🏅",
      icon: Medal,
    },
  ];

  const awardHighlights = [
    {
      year: "2025",
      awards: [
        {
          title: "ISATT Outstanding Publication Award",
          description: "Selection committee with members from five continents",
          recipient: "",
        },
        {
          title: "AERA Outstanding Dissertation Award",
          description: "",
          recipient: "Advisee: Chelsea Cole",
        },
        {
          title: "AATC Outstanding Dissertation Award",
          description: "",
          recipient: "Advisee: Chelsea Cole",
        },
      ],
    },
    {
      year: "2024",
      awards: [
        {
          title: "Distinguished Honor Guard",
          description: "",
          recipient: "Chelsea Cole, Ph.D. Advisee",
        },
        {
          title: "Literati Society of Excellence Award (UK)",
          description: "",
          recipient: "With Ph.D. Advisees HyeSeung Lee, Eunhee Park, and Ambyr Rios",
        },
      ],
    },
    {
      year: "2021",
      awards: [
        {
          title: "American Educational Research Association Legacy Award",
          description: "Recognizing enduring impact on teacher education research",
          recipient: "Students cited in nomination and mentoring record",
        },
      ],
    },
  ];

  const collaborativeImages = [
    { src: "/images/colab1.png", caption: "Graduate students at international conference presentation" },
    { src: "/images/colab2.png", caption: "Research group celebration and collaboration" },
    { src: "/images/colab3.jpg", caption: "Student award ceremony and recognition" },
    { src: "/images/colab4.png", caption: "Mentorship and scholarly achievement" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        {/* Background with achievement shimmer overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.95), rgba(19,36,48,0.92)), radial-gradient(circle at 50% 50%, rgba(201,168,75,0.2), transparent 70%)`,
            backgroundSize: "100% 100%, 100% 100%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/95 via-sage-dark/98 to-sage-dark" />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-10 shadow-soft">
              <GraduationCap className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Student <span className="text-lime italic">Awards</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Celebrating the Achievements of Dr. Craig's Graduate Scholars
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Craig's mentorship has guided generations of doctoral and postdoctoral scholars whose research has earned national and international recognition.
            </p>
            <Button
              asChild
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              <Link to="/contact">Meet My Students →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Recent Major Awards */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["recent-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("recent-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Trophy className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Recent Major Awards
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Outstanding recognition earned by Dr. Craig's graduate students, reflecting excellence in research and scholarship.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentMajorAwards.map((award, index) => {
                const Icon = award.icon;
                return (
                  <div
                    key={`${award.title}-${award.recipient}`}
                    ref={(el) => (sectionRefs.current[`recent-award-${index}`] = el)}
                    className={`bg-white border-2 border-gold/30 rounded-3xl p-6 transition-all duration-500 hover:border-lime hover:shadow-[0_0_25px_rgba(201,168,75,0.2)] hover:-translate-y-2 ${
                      visibleSections.has(`recent-award-${index}`)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <div className="flex flex-col items-center text-center mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-lime/10 flex items-center justify-center mb-3">
                        <Icon className="w-7 h-7 text-lime" />
                      </div>
                      <span className="text-3xl mb-2" aria-hidden>
                        {award.emoji}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter">
                        {award.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-3 leading-tight text-center">
                      {award.title}
                    </h3>
                    <p className="text-sm text-sage-medium font-inter text-center leading-relaxed">
                      <span className="font-semibold">{award.recipient}</span>
                      {award.location && (
                        <>
                          <br />
                          <span className="text-xs">{award.location}</span>
                        </>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Award Highlights Timeline */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('/images/awarrdS1.png')`,
            backgroundPosition: "20% center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/85 via-white/80 to-white/85 z-0" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["highlights-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("highlights-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Star className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Award Highlights Over the Years
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                A timeline of recognition celebrating the collaborative achievements of Dr. Craig and her graduate students.
              </p>
            </div>

            <div className="space-y-12">
              {awardHighlights.map((yearGroup, yearIndex) => (
                <div
                  key={yearGroup.year}
                  ref={(el) => (sectionRefs.current[`year-${yearGroup.year}`] = el)}
                  className={`relative pl-8 border-l-2 border-lime/30 transition-all duration-700 ${
                    visibleSections.has(`year-${yearGroup.year}`)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-8"
                  }`}
                  style={{ transitionDelay: `${yearIndex * 150}ms` }}
                >
                  <div className="absolute -left-3 top-0">
                    <div className="w-6 h-6 rounded-full bg-lime border-2 border-white shadow-soft" />
                  </div>
                  <div className="mb-6">
                    <span className="text-2xl font-bold text-lime font-inter">{yearGroup.year}</span>
                  </div>
                  <div className="space-y-4">
                    {yearGroup.awards.map((award, awardIndex) => (
                      <div
                        key={award.title}
                        className="bg-white/80 backdrop-blur-sm border border-sage-light rounded-2xl p-6 hover:border-lime transition-all duration-300"
                      >
                        <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2">
                          {award.title}
                        </h3>
                        {award.description && (
                          <p className="text-sm text-sage-medium font-inter mb-2">
                            {award.description}
                          </p>
                        )}
                        {award.recipient && (
                          <p className="text-sm font-semibold text-lime font-inter">
                            {award.recipient}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ Collaborative Recognition */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["collaborative-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("collaborative-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Users className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Shared Achievements
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl mb-8">
                These honors reflect the collaborative spirit of Dr. Craig's research groups and the shared success between mentor and mentee — a hallmark of her academic legacy.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {collaborativeImages.map((image, index) => (
                <figure
                  key={image.src}
                  ref={(el) => (sectionRefs.current[`collab-image-${index}`] = el)}
                  className={`relative group overflow-hidden rounded-3xl border-2 border-sage-light/60 shadow-soft transition-all duration-500 hover:shadow-xl hover:border-lime ${
                    visibleSections.has(`collab-image-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sage-dark/90 via-sage-dark/60 to-transparent text-white text-sm font-inter px-4 py-4 opacity-90 group-hover:opacity-100 transition-opacity">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Closing Section */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-dark/95 to-dark-academic/90 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div
              ref={(el) => (sectionRefs.current["closing"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("closing") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed font-inter">
                Dr. Craig's mentorship continues to shape the next generation of teacher education scholars — empowering them to pursue meaningful, award-winning research across continents.
              </p>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/contact">View Supervised Scholars →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StudentAwards;

