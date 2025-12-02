import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Award,
  CalendarDays,
  Globe2,
  Mic,
  MapPin,
  ChevronDown,
  TrendingUp,
  Users,
  Camera,
} from "lucide-react";

type TimelineHighlight = {
  title: string;
  detail: string;
};

type DecadeTimeline = {
  decade: string;
  featured: {
    image: string;
    title: string;
    venue: string;
    description: string;
  };
  highlights: TimelineHighlight[];
};

const timelineData: DecadeTimeline[] = [
  {
    decade: "2020s",
    featured: {
      image: "/images/conImage.png",
      title: "International Teacher Education: Where to from Here?",
      venue: "ISATT Biennial Conference, University of Glasgow, UK (2025)",
      description: "Keynote address charting future directions for international teacher education and narrative inquiry collaborations.",
    },
    highlights: [
      { title: "2025 – The 21st Century Teacher", detail: "5th Annual Türkiye Conference, Istanbul, Türkiye." },
      { title: "2025 – Keynote Addresses (×2)", detail: "National Institute of Education, Singapore." },
      { title: "2025 – Keynote Address", detail: "University of Basel, Switzerland." },
      { title: "2025 – Invited Anna Devitt Jones Teacher Education Lecture", detail: "AERA, Denver, Colorado." },
      { title: "2024 – Teacher Attrition, Burnout, and the Role of Curriculum Making", detail: "University of Thessaly, Greece." },
      { title: "2024 – Self-Study and the Best-Loved Self", detail: "University of Ceara, Brazil." },
      { title: "2023 – Narrative Inquiry: The Story Constellations Approach", detail: "University of Minho, Portugal." },
      { title: "2023 – The Best-Loved Self: Learning from Stories Given Away and Given Back", detail: "University of Minho, Portugal." },
      { title: "2023 – Narrative Inquiry in Teacher Education", detail: "Singapore." },
      { title: "2023 – ISATT Biennial Conference & 40th Anniversary", detail: "University of Bari, Italy." },
      { title: "2021 – Turning Points in Research and Life: The Peripeteia of Our Times", detail: "7th International Forum on Teacher Education." },
      { title: "2021 – Why the Best-Loved Self in Elementary Education?", detail: "Capital Normal University, Beijing, China." },
    ],
  },
  {
    decade: "2010s",
    featured: {
      image: "/images/key1.png",
      title: "Sustaining Beginning Teachers: Attending to the Best-Loved Self",
      venue: "Beijing Normal University, China (2014)",
      description: "Highlighted narrative approaches to supporting novice teachers across global contexts.",
    },
    highlights: [
      { title: "2019 – Growing and Sustaining Teachers", detail: "ENKA Schools, Istanbul, Türkiye." },
      { title: "2019 – Curriculum Making and the Best-Loved Self", detail: "Nanjing, China." },
      { title: "2018 – Teacher-as-Curriculum-Maker", detail: "Shenzhen, China." },
      { title: "2018 – Narrative Inquiry in Teaching and Teacher Education Research", detail: "East China Normal University, Shanghai, China." },
      { title: "2017 – Narrative Inquiry and International Teacher Education", detail: "Singapore & Hong Kong." },
      { title: "2016 – Stories to Live By: In Search of the Best-Loved Self", detail: "Brandon University, Canada." },
      { title: "2015 – Reciprocal Learning Conference", detail: "Shanghai, China." },
      { title: "2015 – Preservice Teacher Education", detail: "Massey University, New Zealand." },
      { title: "2014 – Sustaining Beginning Teachers", detail: "Beijing Normal University, China." },
      { title: "2013 – Why School Reform Does Not Work as Expected", detail: "Uberaba, Brazil." },
      { title: "2012 – Second International Conference for English Language Teacher Educators", detail: "Hyderabad, India." },
    ],
  },
  {
    decade: "2000s",
    featured: {
      image: "/images/colab1.png",
      title: "Narrative Inquiries of School Reform",
      venue: "AERA Annual Meeting, Chicago, IL (2003)",
      description: "Explored narrative accounts of reform initiatives and teacher identities during curriculum change.",
    },
    highlights: [
      { title: "2009 – Korean Institute for Curriculum and Evaluation", detail: "Seoul, South Korea." },
      { title: "2009 – Ewha Women’s University", detail: "Seoul, South Korea." },
      { title: "2008 – Curriculum Conference", detail: "Haifa, Israel." },
      { title: "2005 – University of Victoria", detail: "British Columbia, Canada." },
      { title: "2004 – Canadian Society for Studies in Education", detail: "University of Western Ontario, Canada." },
      { title: "2003 – Narrative Inquiries of School Reform", detail: "AERA, Chicago, IL." },
      { title: "2000 – Expanding Views of Curriculum", detail: "University of Houston." },
    ],
  },
  {
    decade: "1990s",
    featured: {
      image: "/images/colab2.png",
      title: "The New Elementary Social Studies Curriculum: Living the Reality in the Classroom",
      venue: "Calgary Teachers’ Convention (1991)",
      description: "Addressed lived experiences of teachers implementing social studies curriculum reform.",
    },
    highlights: [
      { title: "1999 – School Portfolio Making: Accounting for School Reform Initiatives", detail: "Houston Independent School District." },
      { title: "1995 – Social Studies for the 21st Century", detail: "Banff, Alberta." },
      { title: "1991 – The New Elementary Social Studies Curriculum", detail: "Calgary Teachers’ Convention." },
      { title: "1990 – Social Construction of Knowledge", detail: "Calgary City Principals’ Meeting." },
    ],
  },
  {
    decade: "1980s",
    featured: {
      image: "/images/colab3.jpg",
      title: "An Approach to Intercultural Education: SPEDS",
      venue: "Canadian Council for Multicultural and Intercultural Education, Toronto (1985)",
      description: "Early keynote demonstrating Dr. Craig’s commitment to intercultural understanding and inclusive curriculum.",
    },
    highlights: [
      { title: "1980s – Multiple Provincial Keynotes", detail: "Featured speaker across Alberta and Ontario on narrative curriculum innovations." },
    ],
  },
];

const galleryImages = [
  { src: "/images/conImage.png", caption: "ISATT Biennial Conference, Bari (2023)" },
  { src: "/images/key1.png", caption: "Keynote at National Institute of Education, Singapore" },
  { src: "/images/colab1.png", caption: "AERA Distinguished Lecture, Chicago" },
];

const KeynoteAddresses = () => {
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

  const scrollToTimeline = () => {
    document.getElementById("keynote-timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.95), rgba(19,36,48,0.92)), radial-gradient(circle at 30% 30%, rgba(201,168,75,0.15), transparent 60%), radial-gradient(circle at 70% 70%, rgba(201,168,75,0.12), transparent 50%)`,
            backgroundSize: "100% 100%, 100% 100%, 100% 100%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/95 via-sage-dark/98 to-sage-dark" />
        <div
          className="absolute inset-0 opacity-12"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto mb-10 shadow-soft">
              <Mic className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Keynote Lectures
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Inspiring Educators | Shaping Narratives Worldwide
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Cheryl J. Craig has delivered over 95 keynote and distinguished lectures across five continents, connecting narrative inquiry, curriculum, and teacher education globally.
            </p>
            <Button
              onClick={scrollToTimeline}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Timeline <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Interactive Decade Timeline */}
      <section id="keynote-timeline" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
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
                  Keynotes Across Four Decades
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                A chronological journey through Dr. Craig’s keynote lectures, highlighting the themes, locations, and audiences that have shaped her global scholarly impact.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/30 to-gold/20 hidden lg:block" />

              <div className="space-y-20">
                {timelineData.map((decade, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <div
                      key={decade.decade}
                      ref={(el) => (sectionRefs.current[`decade-${index}`] = el)}
                      className={`relative flex flex-col lg:flex-row ${
                        isLeft ? "lg:items-center" : "lg:flex-row-reverse lg:items-center"
                      } gap-10 transition-all duration-700 ${
                        visibleSections.has(`decade-${index}`)
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-8"
                      }`}
                    >
                      <div
                        className={`lg:w-1/2 bg-white border-2 border-sage-light rounded-3xl overflow-hidden shadow-soft hover:border-lime transition-all duration-500 ${
                          isLeft ? "lg:mr-10" : "lg:ml-10"
                        }`}
                      >
                        <div className="h-64 w-full overflow-hidden">
                          <img
                            src={decade.featured.image}
                            alt={decade.featured.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-8 space-y-4">
                          <span className="text-xs font-semibold uppercase tracking-wider text-lime font-inter">
                            {decade.decade}
                          </span>
                          <h3 className="text-2xl font-merriweather font-bold text-sage-dark leading-snug">
                            {decade.featured.title}
                          </h3>
                          <p className="text-sm font-semibold text-gold font-inter">
                            {decade.featured.venue}
                          </p>
                          <p className="text-sm text-sage-medium font-inter leading-relaxed">
                            {decade.featured.description}
                          </p>
                        </div>
                      </div>

                      <div className="lg:w-1/2">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-4 h-4 rounded-full bg-lime shadow-[0_0_12px_rgba(201,168,75,0.6)]" />
                          <h4 className="text-lg font-merriweather font-bold text-sage-dark">
                            Highlights
                          </h4>
                        </div>
                        <div className="grid gap-4">
                          {decade.highlights.map((highlight, highlightIndex) => (
                            <div
                              key={`${highlight.title}-${highlight.detail}`}
                              className="bg-white/90 border border-sage-light rounded-2xl p-4 hover:border-lime transition-all duration-300"
                            >
                              <p className="text-sm font-merriweather font-semibold text-sage-dark mb-2">
                                {highlight.title}
                              </p>
                              {highlight.detail && (
                                <p className="text-xs text-sage-medium font-inter leading-relaxed">
                                  {highlight.detail}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Global Impact Summary */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-dark/95 to-dark-academic/90 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["impact"] = el)}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 text-center transition-all duration-700 ${
                visibleSections.has("impact") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid md:grid-cols-3 gap-10">
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto">
                    <Award className="w-8 h-8 text-lime" />
                  </div>
                  <p className="text-4xl font-merriweather font-bold">95+</p>
                  <p className="text-sm text-white/80 font-inter">Keynote & Distinguished Lectures</p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto">
                    <Globe2 className="w-8 h-8 text-lime" />
                  </div>
                  <p className="text-4xl font-merriweather font-bold">30+</p>
                  <p className="text-sm text-white/80 font-inter">Countries Reached</p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto">
                    <Users className="w-8 h-8 text-lime" />
                  </div>
                  <p className="text-4xl font-merriweather font-bold">5</p>
                  <p className="text-sm text-white/80 font-inter">Continents Connected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ Photo Gallery Preview */}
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
                  Global Keynote Moments
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Highlights from Dr. Craig’s keynote lectures across continents, capturing the energy, audiences, and conversations sparked by her scholarship.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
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

      {/* 5️⃣ Closing Reflection */}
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
                Across four decades, Dr. Craig’s keynote lectures have connected narrative inquiry with the lived realities of education — bridging continents, cultures, and generations.
              </p>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/speaking/lectures">Explore Invited Lectures →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default KeynoteAddresses;








