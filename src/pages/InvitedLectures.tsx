import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Globe2,
  MapPin,
  ChevronDown,
  Users,
  Camera,
  CalendarDays,
  Building2,
} from "lucide-react";

type FeaturedLecture = {
  university: string;
  topic: string;
  location: string;
  year: string;
  country: string;
};

type TimelineLecture = {
  year: string;
  university: string;
  location: string;
  topic?: string;
};

type DecadeLectures = {
  decade: string;
  lectures: TimelineLecture[];
};

const featuredLectures: FeaturedLecture[] = [
  {
    university: "East China Normal University",
    topic: "Narrative Inquiry Practices in Teacher Ed",
    location: "Shanghai, China",
    year: "2018",
    country: "China",
  },
  {
    university: "University of Thessaly",
    topic: "Teacher Attrition & the Best-Loved Self",
    location: "Volos, Greece",
    year: "2024",
    country: "Greece",
  },
  {
    university: "University of Minho",
    topic: "Narrative Methods for Curriculum Inquiry",
    location: "Portugal",
    year: "2023",
    country: "Portugal",
  },
  {
    university: "Brandon University",
    topic: "Sustaining Identity in Teaching",
    location: "Canada",
    year: "2016",
    country: "Canada",
  },
];

const timelineData: DecadeLectures[] = [
  {
    decade: "2020s",
    lectures: [
      {
        year: "2024",
        university: "University of Thessaly",
        location: "Volos, Greece",
        topic: "Teacher Attrition and the Role of Curriculum Making",
      },
      {
        year: "2023",
        university: "University of Minho",
        location: "Portugal",
        topic: "Narrative Inquiry: Story Constellations Approach",
      },
      {
        year: "2023",
        university: "University of Minho",
        location: "Portugal",
        topic: "The Best-Loved Self in Teacher-Learning",
      },
      {
        year: "2023",
        university: "National Institute of Education",
        location: "Singapore",
        topic: "Lived Stories and Professional Identity",
      },
      {
        year: "2021",
        university: "Capital Normal University",
        location: "Beijing, China",
        topic: "Why Narrative Inquiry Matters Post-COVID",
      },
    ],
  },
  {
    decade: "2010s",
    lectures: [
      {
        year: "2019",
        university: "ENKA Schools",
        location: "Istanbul, Türkiye",
        topic: "Growing & Sustaining the Teachers We Need",
      },
      {
        year: "2018",
        university: "East China Normal University",
        location: "Shanghai, China",
        topic: "Narrative Inquiry in Teaching and Teacher Education",
      },
      {
        year: "2017",
        university: "Singapore & Hong Kong",
        location: "Multiple Institutions",
        topic: "International Teacher Ed Reform",
      },
      {
        year: "2016",
        university: "Brandon University",
        location: "Canada",
        topic: "Stories to Live By",
      },
      {
        year: "2015",
        university: "Massey University",
        location: "New Zealand",
        topic: "Reciprocal Learning in Global Contexts",
      },
      {
        year: "2014",
        university: "Beijing Normal University",
        location: "China",
        topic: "Sustaining Beginning Teachers",
      },
    ],
  },
  {
    decade: "2000s",
    lectures: [
      {
        year: "2009",
        university: "Ewha Women's University",
        location: "Seoul, South Korea",
      },
      {
        year: "2009",
        university: "Korean Institute for Curriculum and Evaluation",
        location: "Seoul, South Korea",
      },
      {
        year: "2004",
        university: "University of Western Ontario",
        location: "Canada",
      },
      {
        year: "2003",
        university: "University of Houston",
        location: "USA",
      },
    ],
  },
  {
    decade: "1990s & Earlier",
    lectures: [
      {
        year: "1995",
        university: "Banff Conference",
        location: "Banff, Alberta, Canada",
      },
      {
        year: "1991",
        university: "Calgary Teachers' Convention",
        location: "Calgary, Canada",
      },
      {
        year: "1990",
        university: "Calgary City Principals' Meeting",
        location: "Calgary, Canada",
      },
    ],
  },
];

const galleryImages = [
  { src: "/images/key1.png", caption: "University of Minho, Portugal (2023)" },
  { src: "/images/conImage.png", caption: "National Institute of Education, Singapore (2023)" },
  { src: "/images/colab1.png", caption: "Brandon University, Canada" },
  { src: "/images/colab2.png", caption: "International Lecture Series" },
];

const InvitedLectures = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [expandedDecades, setExpandedDecades] = useState<Set<string>>(new Set());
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

  const scrollToFeatured = () => {
    document.getElementById("featured-lectures")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTimeline = () => {
    document.getElementById("lectures-timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleDecade = (decade: string) => {
    setExpandedDecades((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(decade)) {
        newSet.delete(decade);
      } else {
        newSet.add(decade);
      }
      return newSet;
    });
  };

  const getCountryFlag = (country: string): string => {
    const flags: { [key: string]: string } = {
      China: "🇨🇳",
      Greece: "🇬🇷",
      Portugal: "🇵🇹",
      Canada: "🇨🇦",
      "South Korea": "🇰🇷",
      USA: "🇺🇸",
      Türkiye: "🇹🇷",
      Singapore: "🇸🇬",
      "New Zealand": "🇳🇿",
      Brazil: "🇧🇷",
    };
    return flags[country] || "🌍";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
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
              <GraduationCap className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Invited Lectures
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Sharing Insights with Scholars Around the World
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Craig has been invited by leading universities across North America, Europe, Asia, and South America to speak on narrative inquiry, curriculum making, and teacher professionalism.
            </p>
            <Button
              onClick={scrollToFeatured}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Highlights <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Featured Institutional Lectures */}
      <section id="featured-lectures" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["featured-header"] = el)}
              className={`mb-16 transition-all duration-700 ${
                visibleSections.has("featured-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Building2 className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Featured Institutional Lectures
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Distinguished invitations from leading universities worldwide, recognizing Dr. Craig's expertise in narrative inquiry and teacher education.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {featuredLectures.map((lecture, index) => (
                <div
                  key={`${lecture.university}-${lecture.year}`}
                  ref={(el) => (sectionRefs.current[`featured-${index}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-3xl p-8 hover:border-lime hover:shadow-xl transition-all duration-500 group ${
                    visibleSections.has(`featured-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{getCountryFlag(lecture.country)}</div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter bg-lime/10 px-3 py-1 rounded-full">
                      {lecture.year}
                    </span>
                  </div>
                  <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-2 group-hover:text-lime transition-colors">
                    {lecture.university}
                  </h3>
                  <p className="text-sm font-semibold text-gold font-inter mb-3">
                    {lecture.topic}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-sage-medium font-inter">
                    <MapPin className="w-4 h-4" />
                    <span>{lecture.location}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button
                onClick={scrollToTimeline}
                variant="outline"
                className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
              >
                View Full List <ChevronDown className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Full Timeline of Invited Lectures */}
      <section id="lectures-timeline" className="py-24 bg-gradient-to-b from-white to-sage-dark/5 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url('/images/lec.png')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/75 to-white/80" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["timeline-header"] = el)}
              className={`mb-16 transition-all duration-700 ${
                visibleSections.has("timeline-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <CalendarDays className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Full Timeline of Invited Lectures
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                A comprehensive chronological record of Dr. Craig's invited institutional lectures across four decades.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold/60 via-gold/40 to-gold/20 hidden lg:block" />

              <div className="space-y-12">
                {timelineData.map((decadeData, index) => {
                  const isExpanded = expandedDecades.has(decadeData.decade);
                  
                  return (
                    <div
                      key={decadeData.decade}
                      ref={(el) => (sectionRefs.current[`decade-${index}`] = el)}
                      className={`relative pl-8 lg:pl-12 transition-all duration-700 ${
                        visibleSections.has(`decade-${index}`)
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-8"
                      }`}
                    >
                      <div className="absolute left-0 top-6 w-4 h-4 rounded-full bg-lime shadow-[0_0_12px_rgba(201,168,75,0.6)] hidden lg:block" />
                      
                      <div className="bg-white/90 border border-sage-light rounded-2xl p-6 hover:border-lime transition-all duration-300">
                        <button
                          onClick={() => toggleDecade(decadeData.decade)}
                          className="w-full flex items-center justify-between mb-4 text-left"
                        >
                          <h3 className="text-3xl font-merriweather font-bold text-sage-dark">
                            {decadeData.decade}
                          </h3>
                          <ChevronDown
                            className={`w-5 h-5 text-lime transition-transform duration-300 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="space-y-4">
                            {decadeData.lectures.map((lecture, lectureIndex) => (
                              <div
                                key={`${lecture.year}-${lectureIndex}`}
                                className="border-l-2 border-lime/30 pl-4 py-2 hover:border-lime transition-colors"
                              >
                                <div className="flex items-start gap-3 mb-1">
                                  <span className="text-base font-semibold text-gold font-inter min-w-[60px]">
                                    {lecture.year}
                                  </span>
                                  <div className="flex-1">
                                    <p className="text-base font-merriweather font-semibold text-sage-dark">
                                      {lecture.university}
                                    </p>
                                    <p className="text-sm text-sage-medium font-inter mt-1">
                                      {lecture.location}
                                    </p>
                                    {lecture.topic && (
                                      <p className="text-sm text-sage-medium/80 font-inter italic mt-1">
                                        "{lecture.topic}"
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ Global Recognition Counter */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-dark/95 to-dark-academic/90 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["counter"] = el)}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 text-center transition-all duration-700 ${
                visibleSections.has("counter") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div
                className="absolute inset-0 opacity-6 rounded-3xl"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(201,168,75,0.3), transparent 70%)`,
                }}
              />
              <div className="relative z-10">
                <div className="grid md:grid-cols-3 gap-10">
                  <div className="space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto">
                      <Building2 className="w-8 h-8 text-lime" />
                    </div>
                    <p className="text-4xl font-merriweather font-bold">30+</p>
                    <p className="text-sm text-white/80 font-inter">Universities Worldwide</p>
                  </div>
                  <div className="space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto">
                      <Globe2 className="w-8 h-8 text-lime" />
                    </div>
                    <p className="text-4xl font-merriweather font-bold">15+</p>
                    <p className="text-sm text-white/80 font-inter">Countries</p>
                  </div>
                  <div className="space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto">
                      <Users className="w-8 h-8 text-lime" />
                    </div>
                    <p className="text-4xl font-merriweather font-bold">40+</p>
                    <p className="text-sm text-white/80 font-inter">Invited Institutional Talks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Speaking Gallery Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["gallery-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("gallery-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Camera className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Speaking Gallery Preview
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Highlights from Dr. Craig's invited lectures across continents, capturing the scholarly dialogue and institutional engagement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {galleryImages.map((image, index) => (
                <figure
                  key={image.caption}
                  ref={(el) => (sectionRefs.current[`gallery-${index}`] = el)}
                  className={`relative group overflow-hidden rounded-3xl border-2 border-sage-light/60 shadow-soft transition-all duration-500 hover:border-lime hover:shadow-xl ${
                    visibleSections.has(`gallery-${index}`)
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

            <div className="text-center mt-12">
              <Button
                asChild
                variant="outline"
                className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
              >
                <Link to="/speaking/conferences">View Full Speaking Gallery →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ Closing CTA */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-dark-academic/90 to-sage-dark/95 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: "linear-gradient(90deg, rgba(201,168,75,0.2) 1px, transparent 1px)",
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
              <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed font-inter">
                Across decades of scholarship, Dr. Craig continues to support educators and scholars through stories of practice, identity, and transformation.
              </p>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/speaking/conferences">Explore Conference Presentations →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InvitedLectures;

