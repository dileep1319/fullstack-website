import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Users,
  Building2,
  Globe2,
  ChevronDown,
  Lightbulb,
  Award,
  ExternalLink,
  FileText,
  Calendar,
  BookOpen,
  Download,
  Image as ImageIcon,
  Play,
  Video,
} from "lucide-react";

const CITE = () => {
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
              <Lightbulb className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              CITE
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Collaborative for Innovation in Teacher Education
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              A research network connecting scholars, policymakers, and teachers to advance innovative teacher education practices.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["about"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("about")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-6">
                    About the Collaborative
                  </h2>
                  <p className="text-lg text-sage-medium font-inter leading-relaxed mb-6">
                    The Collaborative for Innovation in Teacher Education (CITE)—The Collaborative, for short—was launched by The Department of Teaching, Learning and Culture (TLAC) at Texas A&M University (TAMU) and the School of Education & Human Development (SEHD), with Dr. Craig serving as Founding Director.
                  </p>
                  <div className="bg-lime/10 border-2 border-lime/30 rounded-2xl p-6">
                    <a
                      href="https://cite.tamu.edu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-lime hover:text-lime-bright font-semibold text-lg transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Visit the official CITE website</span>
                    </a>
                  </div>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-md rounded-xl overflow-hidden border-2 border-sage-light/30 bg-white shadow-md">
                    <img
                      src="/images/aboutCITE.png"
                      alt="About the Collaborative for Innovation in Teacher Education"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Section */}
      <section className="py-24 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["award"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("award")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-3xl p-8 lg:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-lime/20 flex items-center justify-center flex-shrink-0">
                        <Award className="w-8 h-8 text-lime" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl lg:text-3xl font-merriweather font-bold text-white mb-4">
                          The Wisniewski Teacher Education Award of The Society of Professors
                        </h2>
                      </div>
                    </div>
                    <p className="text-white/90 font-inter leading-relaxed mb-4">
                      The Technology and Teacher Education Program Area received the <span className="text-lime font-semibold">Wisniewski Teacher Education Award</span> for creating the Collaborative for Innovation in Teacher Education from the Society of Professors, an organization started by John Dewey in 1910.
                    </p>
                    <p className="text-white/90 font-inter leading-relaxed mb-4">
                      The Wisniewski Teacher Education Award of The Society of Professors of Education (SPE) is presented annually to recognize and honor an outstanding teacher education program at a college or university. The purpose of the Award is to honor an institution which has made a significant contribution to the theory and practice of teacher education. The Wisniewski Award recognizes particularly the Collaborative's integration of theory and practice, strength of foundational study, and effective innovation in the field of teacher education.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md rounded-xl overflow-hidden border-2 border-white/20 bg-white/5 backdrop-blur-sm">
                      <img
                        src="/images/CITE1.png"
                        alt="Wisniewski Teacher Education Award"
                        className="w-full h-auto object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          console.error("Failed to load CITE1.png award image");
                          console.error("Attempted URL:", target.src);
                          console.error("Current location:", window.location.href);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Annual Reports Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["reports"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("reports")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-12 text-center">
                The Collaborative's Annual Reports
              </h2>

              <div className="space-y-8">
                {/* 2023-2024 Report */}
                <div className="bg-white border-2 border-sage-light rounded-2xl p-8 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-lime/15 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-8 h-8 text-lime" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-4">
                        2023-2024
                      </h3>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        Now in its third year, the Collaborative for Innovation in Teacher Education (CITE) continues to grow in reach, influence, and impact. Following a landmark year in 2023—capped by receiving the Innovation in Teacher Education Award from the Society of Professors at AERA—the Collaborative entered 2024 with a deepened commitment to relationship-building and community engagement.
                      </p>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        This year, while no major external award was granted to the Collaborative itself, Founding Director Cheryl Craig received a Legacy Award from a partnering school district, signaling the strengthening of university–school partnerships and the Collaborative's expanding reputation. With nearly 3,000 educators from 18 countries and 24 U.S. states participating in CITE events to date, the Collaborative's programming continues to resonate deeply—especially with early-career teachers who identify with its mission.
                      </p>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        From the development of impactful Holocaust education courses to the grassroots uptake of a virtual travel study workshop, CITE's initiatives are not only sustaining momentum but inspiring innovation in teacher education across local and global contexts.
                      </p>
                      <a
                        href="/pdfs/2023-2024_annual_report.pdf"
                        download="2023-2024_annual_report.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download 2023-2024 Annual Report (PDF)</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 2022-2023 Report */}
                <div className="bg-white border-2 border-sage-light rounded-2xl p-8 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-lime/15 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-8 h-8 text-lime" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-4">
                        2022-2023
                      </h3>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        The Collaborative's second year of existence was even more successful than its first! Not only did the Collaborative feature its first international event with panel members participating from around the world (i.e., India, Iceland, Canada, France), it also hosted a symposium with Marilyn Cochran-Smith and Gloria Ladson-Billings as invited speakers and Cheryl Craig, the Collaborative's Director, as the moderator.
                      </p>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        The uptick in national and international visitors at our sponsored events continues. More and more preservice and induction year teachers are attending —with one enthusiastically noting that the Collaborative delivers "total awe moments." The variety in the programming is an attraction especially when those teaching classes present their research. But undergraduate and graduate students also like it when teacher educators from other countries—Germany, for instance—are attracted to the sessions just as much as they are.
                      </p>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        In 2023-2024, another exciting program is planned. Events include another symposium (an even larger one), other book launches, more research note presentations and a workshop. Former graduate students will also share their work. A practitioner journal will also be launched in 2024. A very exciting year lies ahead for the Collaborative. Please consider attending the many hosted events.
                      </p>
                      <a
                        href="/pdfs/2022-2023_annual_report.pdf"
                        download="2022-2023_annual_report.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download 2022-2023 Annual Report (PDF)</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 2021-2022 Report */}
                <div className="bg-white border-2 border-sage-light rounded-2xl p-8 hover:border-lime transition-all duration-500">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-lime/15 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-8 h-8 text-lime" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-4">
                        2021-2022
                      </h3>
                      <p className="text-sage-medium font-inter leading-relaxed mb-4">
                        The Collaborative for Innovation in Teacher Education (CITE)—The Collaborative, for short—, launched by The Department of Teaching, Learning and Culture (TLAC) at Texas A&M University (TAMU) and the School of Education & Human Development (SEHD), for which Dr. Craig is serving as Founding Director, published its first annual report. Throughout the 2021-2022 academic year, the Collaborative has developed online teacher professional development courses and offered book launches, research presentations, and keynote addresses.
                      </p>
                      <a
                        href="/pdfs/annual_report2021-2022.pdf"
                        download="annual_report2021-2022.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download 2021-2022 Annual Report (PDF)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 bg-gradient-to-br from-sage-light via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["events"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("events")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-4 text-center">
                Lectures, Research Note Presentations & Book Launches
              </h2>
              <p className="text-lg text-sage-medium font-inter text-center mb-12 max-w-3xl mx-auto">
                Explore the Collaborative's diverse programming featuring renowned experts, innovative research, and transformative educational dialogues.
              </p>

              <div className="space-y-6">
                {/* Featured Event */}
                <div className="bg-white border-2 border-lime/30 rounded-2xl overflow-hidden shadow-lg group">
                  <div className="relative aspect-video bg-sage-dark/10">
                    <img
                      src="/images/CITEthumbnail1.png"
                      alt="Dialogues in Transforming Education"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                      <a
                        href="https://www.youtube.com/watch?v=Tw4t9-i1uws"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-16 h-16 rounded-full bg-lime/90 hover:bg-lime flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                      >
                        <Play className="w-8 h-8 text-sage-dark ml-1" fill="currentColor" />
                      </a>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <Calendar className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-2 group-hover:text-lime transition-colors">
                          Dialogues in Transforming Education
                        </h3>
                        <p className="text-sage-medium font-inter mb-2">
                          Renowned experts in teacher education, Drs. Gloria Ladson-Billings and Marilyn Cochran-Smith, discuss navigating through K-12 teaching in a conversation moderated by SEHD professor, Dr. Cheryl Craig.
                        </p>
                        <p className="text-sm text-lime font-semibold font-inter mb-3">
                          March 29, 2023
                        </p>
                        <a
                          href="https://www.youtube.com/watch?v=Tw4t9-i1uws"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-lime hover:text-lime-bright font-semibold transition-colors"
                        >
                          <Video className="w-5 h-5" />
                          <span>Watch on YouTube</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Events Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { title: "Celebrating the Success of the 4+1 Program", presenter: "Dr. Karen Burgard", date: "March 26, 2025", youtubeId: "p9JJJ7KAKVs" },
                    { title: "The Tools Have Always Been There: Excavating Classroom Practices and Materials", presenter: "Dr. Karen Burgard", date: "February 11, 2025", youtubeId: "G61tTEsUZsw" },
                    { title: "Celebration: TAMU CPED Program of the Year 2024", date: "January 29, 2025", youtubeId: "Hw2E6WUUSLU" },
                    { title: "Rays of Hope amid the Clouds: Exploring Mental Health and Wellbeing in Texas Teachers", presenter: "Dr. Eleanor Su-Keene", date: "October 30, 2024", youtubeId: "U98r4CGhj08" },
                    { title: "Drawn to the Flame: Teachers' Stories of Burnout", presenter: "Editors and Chapter Authors", date: "April 23, 2024", youtubeId: "is7B3ckWAb0" },
                    { title: "Relational Realms: Helping Educators Navigate and Cultivate Healthy Schoolhouse Relationships", presenter: "Dr. Diana Wandix-White & Dr. Vicki Mokuria", date: "March 28, 2024", youtubeId: "faqkU6Vlhso" },
                    { title: "Black Transnational Languages and Literacy", presenter: "Dr. Allison Skerrett", date: "February 28, 2024", youtubeId: "PU5RqCL9YFU" },
                    { title: "Teacher Education in Texas", presenter: "Dr. Allison Skerrett", date: "February 28, 2024", youtubeId: "U6_qbIYH5fY" },
                    { title: "Building Quantitative Evidence in Clinical Teacher Education", presenter: "Dr. Matthew Ronfeldt", date: "February 15, 2024", youtubeId: "DkQmL3jZ_hE" },
                    { title: "Black Hair Persecution in K-12 Schools: A Multi-state Media Analysis", presenter: "Dr. Chaddrick James-Gallaway, Dr. ArCasia James-Gallaway & Dr. Autumn Griffin", date: "February 8, 2024", youtubeId: "2gw8hz0ZiIc" },
                    { title: "Publishing in the New Practitioner Journal 'BRIDGE: Bringing Research In Direct Grasp of Educators'", presenter: "Dr. Denise McDonald", date: "January 25, 2024", youtubeId: "b5csRVeSdyg" },
                    { title: "The Third Rail: A Critical Discourse Policy Analysis of States' School Discipline Policies within the Practice and Theory Colloquy", presenter: "Dr. John A. Williams III", date: "September 28, 2023", youtubeId: "jfCJuhr4aLk" },
                    { title: "Pioneering pedagogy: An innovative approach to global education via a virtual study abroad model", presenter: "Dr. Michelle Kwok & Dr. Jay Woodward", date: "October 19, 2023", youtubeId: "3nKPH8rOK60" },
                    { title: "THE \"PROBLEM\" OF TEACHER EDUCATION: TENSIONS AND TREND", presenter: "Dr. Marilyn Cochran-Smith", date: "March 29, 2023", note: "Dean's Distinguished Lecture", youtubeId: "ftPB_GxaZNU" },
                    { title: "Preparing to Teach ALL Students Well: Post Pandemic Pedagogy", presenter: "Gloria Ladson-Billings", date: "March 28, 2023", youtubeId: "_3mKSiGYphg" },
                    { title: "[Book Launch] Learning, Learning and the Best-Loved Self in Teaching and Teacher Education", presenter: "Faculty Academy", date: "February 12, 2023", youtubeId: "OdX9PGW5ddM" },
                    { title: "Creating Liberatory Literacy Spaces with BIPOC Students", presenter: "Dr. Kimberly N. Parker", date: "January 25, 2023", youtubeId: "befRuQINbTA" },
                    { title: "Lost or Found in Translation? Translating Educational Research into Practice: Challenges and Promises", presenter: "Lily Orland-Barak, Ph.D., University of Haifa", date: "November 8, 2022", youtubeId: "YMOCzYMy0QY" },
                    { title: "Examining Clinical Teaching observation scores as a measure of preservice teacher quality", presenter: "Dr. Brendan Bartanen & Dr. Andrew Kwok", date: "January 27, 2022", youtubeId: "0gnoFs0_xZA" },
                    { title: "Curriculum Remix We Got This", presenter: "Cornelius Minor", date: "October 19, 2021", youtubeId: "Tr9MJ1T-kSs" },
                  ].map((event, index) => (
                    <div
                      key={index}
                      className="bg-white border-2 border-sage-light rounded-xl overflow-hidden hover:border-lime transition-all duration-500 hover:shadow-md group"
                    >
                      {event.youtubeId && (
                        <div className="relative aspect-video bg-sage-dark/10">
                          <img
                            src={
                              index === 19 ? "/images/T20.png" : 
                              getYouTubeThumbnail(event.youtubeId)
                            }
                            alt={event.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              if (index !== 19) {
                                target.src = `https://img.youtube.com/vi/${event.youtubeId}/hqdefault.jpg`;
                              }
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                            <a
                              href={`https://www.youtube.com/watch?v=${event.youtubeId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-14 h-14 rounded-full bg-lime/90 hover:bg-lime flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                            >
                              <Play className="w-7 h-7 text-sage-dark ml-1" fill="currentColor" />
                            </a>
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <Calendar className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm text-lime font-semibold font-inter mb-2">
                              {event.date}
                            </p>
                            <h4 className="text-base font-merriweather font-bold text-sage-dark mb-2 leading-tight group-hover:text-lime transition-colors">
                              {event.title}
                            </h4>
                            {event.presenter && (
                              <p className="text-sm text-sage-medium font-inter">
                                {event.presenter}
                              </p>
                            )}
                            {event.note && (
                              <p className="text-xs text-lime font-semibold font-inter mt-1">
                                {event.note}
                              </p>
                            )}
                            {event.youtubeId && (
                              <a
                                href={`https://www.youtube.com/watch?v=${event.youtubeId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs text-lime hover:text-lime-bright font-semibold mt-3 transition-colors"
                              >
                                <Video className="w-4 h-4" />
                                <span>Watch on YouTube</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CITE;

