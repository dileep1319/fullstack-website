import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Video,
  Play,
  CalendarDays,
  ChevronDown,
  Film,
  Users,
  ExternalLink,
} from "lucide-react";

type DigitalStory = {
  title: string;
  youtubeId?: string;
  youtubeUrl?: string;
};

const DigitalStories = () => {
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

  const getYouTubeThumbnail = (videoId: string): string => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const featuredStory: DigitalStory = {
    title: "teachHOUSTON STEM Interactive: STEM For All Showcase Entry",
    youtubeId: "cLRKoRif0k4", // 1st video link
    youtubeUrl: "https://www.youtube.com/watch?v=cLRKoRif0k4",
  };

  const digitalStories: DigitalStory[] = [
    { title: "Female in STEM", youtubeId: "iEVuymgUZYk", youtubeUrl: "https://www.youtube.com/watch?v=iEVuymgUZYk" },
    { title: "Value of Scholarship Grants", youtubeId: "", youtubeUrl: "" },
    { title: "Becoming a Wounded Healer: The transformative journey of an NSF STEM scholarship student", youtubeId: "_ca_LYIwW94", youtubeUrl: "https://www.youtube.com/watch?v=_ca_LYIwW94" },
    { title: "Different Ways to Know NCLB", youtubeId: "ZlS1jAPTiAE", youtubeUrl: "https://www.youtube.com/watch?v=ZlS1jAPTiAE" },
    { title: "Through Ni's Eyes: Children's Experiences of Cultural Outings at Reed Academy", youtubeId: "tjODMgW2xrM", youtubeUrl: "https://www.youtube.com/watch?v=tjODMgW2xrM" },
    { title: "Teachers Collaborate: School is a professional learning community", youtubeId: "Qn5FQKkIWlA", youtubeUrl: "https://www.youtube.com/watch?v=Qn5FQKkIWlA" },
    { title: "Teaching Inquiry-based Learning to Pre-service Teachers", youtubeId: "IKdNi0T1rxo", youtubeUrl: "https://www.youtube.com/watch?v=IKdNi0T1rxo" },
    { title: "An inquiry into inquiry", youtubeId: "5v3nRYeZDbo", youtubeUrl: "https://www.youtube.com/watch?v=5v3nRYeZDbo" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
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
              <Video className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Digital Stories
            </h1>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Explore digital narratives, video features, and multimedia content showcasing research, teaching, and impact in education.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Story Section */}
      <section className="py-24 bg-gradient-to-br from-white via-sage-light/5 to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["featured"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("featured")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-gradient-to-br from-lime/10 via-white to-lime/5 border-2 border-lime/30 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                {featuredStory.youtubeId ? (
                  <div className="relative aspect-video bg-sage-dark/10 overflow-hidden">
                    <img
                      src={getYouTubeThumbnail(featuredStory.youtubeId)}
                      alt={featuredStory.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src.includes('maxresdefault')) {
                          target.src = `https://img.youtube.com/vi/${featuredStory.youtubeId}/hqdefault.jpg`;
                        } else if (target.src.includes('hqdefault')) {
                          target.src = `https://img.youtube.com/vi/${featuredStory.youtubeId}/mqdefault.jpg`;
                        }
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors">
                      <a
                        href={featuredStory.youtubeUrl || `https://www.youtube.com/watch?v=${featuredStory.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-20 h-20 rounded-full bg-lime/90 hover:bg-lime flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                      >
                        <Play className="w-10 h-10 text-sage-dark ml-1" fill="currentColor" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-video bg-gradient-to-br from-sage-dark/20 via-sage-dark/10 to-lime/20 flex items-center justify-center">
                    <div className="text-center">
                      <Video className="w-16 h-16 text-lime/50 mx-auto mb-4" />
                      <p className="text-sage-medium font-inter">Video coming soon</p>
                    </div>
                  </div>
                )}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-6">
                    <Film className="w-8 h-8 text-lime" />
                    <span className="text-sm font-semibold text-lime uppercase tracking-wide">Featured Digital Story</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                    {featuredStory.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    <Users className="w-5 h-5 text-sage-medium" />
                    <span className="text-sage-medium font-inter">
                      Cheryl J. Craig, Jacqueline Ekeoba, Liandra Larsen, Mariam Manuel, Ramona Mateer
                    </span>
                  </div>
                  <p className="text-sage-medium font-inter leading-relaxed mb-4">
                    An interactive digital showcase featuring the teachHOUSTON STEM program, highlighting innovative approaches to STEM teacher education and the transformative impact on students and educators.
                  </p>
                  {featuredStory.youtubeId && (
                    <a
                      href={featuredStory.youtubeUrl || `https://www.youtube.com/watch?v=${featuredStory.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Watch on YouTube</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Stories Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["stories"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("stories")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-12 text-center">
                Digital Story Collection
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {digitalStories.map((story, index) => (
                  <div
                    key={index}
                    ref={(el) => (sectionRefs.current[`story-${index}`] = el)}
                    className={`bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group ${
                      visibleSections.has(`story-${index}`)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Video Thumbnail */}
                    {story.youtubeId ? (
                      <div className="relative aspect-video bg-sage-dark/10 overflow-hidden">
                        <img
                          src={getYouTubeThumbnail(story.youtubeId)}
                          alt={story.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            if (target.src.includes('maxresdefault')) {
                              target.src = `https://img.youtube.com/vi/${story.youtubeId}/hqdefault.jpg`;
                            } else if (target.src.includes('hqdefault')) {
                              target.src = `https://img.youtube.com/vi/${story.youtubeId}/mqdefault.jpg`;
                            }
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                          <a
                            href={story.youtubeUrl || `https://www.youtube.com/watch?v=${story.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-16 h-16 rounded-full bg-lime/90 group-hover:bg-lime flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg"
                          >
                            <Play className="w-8 h-8 text-sage-dark ml-1" fill="currentColor" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="relative aspect-video bg-gradient-to-br from-sage-dark/20 via-sage-dark/10 to-lime/20 group-hover:from-sage-dark/30 group-hover:via-sage-dark/20 group-hover:to-lime/30 transition-all duration-500 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative z-10 text-center">
                          <Video className="w-12 h-12 text-lime/50 mx-auto mb-2" />
                          <p className="text-xs text-sage-medium font-inter">Video coming soon</p>
                        </div>
                      </div>
                    )}

                    {/* Story Content */}
                    <div className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <Video className="w-5 h-5 text-lime flex-shrink-0 mt-1" />
                        <h3 className="text-lg font-merriweather font-bold text-sage-dark group-hover:text-lime transition-colors line-clamp-3">
                          {story.title}
                        </h3>
                      </div>
                      {story.youtubeId && (
                        <a
                          href={story.youtubeUrl || `https://www.youtube.com/watch?v=${story.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-lime hover:text-lime-bright font-semibold transition-colors mt-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Watch on YouTube</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-24 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div
              ref={(el) => (sectionRefs.current["closing"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("closing")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white mb-6">
                Exploring Education Through Digital Narratives
              </h2>
              <p className="text-lg text-white/90 font-inter leading-relaxed mb-8">
                These digital stories capture the lived experiences, transformative journeys, and collaborative efforts that shape teaching and learning in diverse educational contexts.
              </p>
              <Link to="/media/cite">
                <Button className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300 hover:scale-105">
                  Explore CITE Collaborative →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DigitalStories;
