import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Newspaper,
  CalendarDays,
  ChevronDown,
  BookOpen,
  Award,
  ExternalLink,
  Video,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NewsPress = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [carouselIndex, setCarouselIndex] = useState(0);
  
  const awardImages = ["/images/newss.png", "/images/awardnew1.png"];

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
              <Newspaper className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              News
            </h1>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Latest news, press releases, and media coverage featuring Dr. Craig's research and contributions to education.
            </p>
          </div>
        </div>
      </section>

      {/* Award Header Section */}
      <section className="py-16 bg-gradient-to-br from-lime/10 via-white to-lime/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["award-header"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("award-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="text-center mb-8">
                <Award className="w-16 h-16 text-lime mx-auto mb-6" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-8">
                  CHERYL J. CRAIG RECEIVED THE JANUSZ KORCZAK EXCELLENCE IN EDUCATION AWARD
                </h2>
              </div>
              
              {/* Carousel */}
              <div className="relative max-w-4xl mx-auto">
                <div className="relative overflow-hidden rounded-2xl shadow-xl bg-white">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
                  >
                    {awardImages.map((img, index) => (
                      <div key={index} className="w-full flex-shrink-0 flex items-center justify-center p-4 md:p-8">
                        <img
                          src={img}
                          alt={`Janusz Korczak Award ${index + 1}`}
                          className="max-w-full h-auto object-contain"
                          style={{ maxHeight: '600px' }}
                        />
                      </div>
                    ))}
                  </div>
                  
                  {/* Navigation Buttons */}
                  {awardImages.length > 1 && (
                    <>
                      <button
                        onClick={() => setCarouselIndex((prev) => (prev === 0 ? awardImages.length - 1 : prev - 1))}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-sage-dark rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={() => setCarouselIndex((prev) => (prev === awardImages.length - 1 ? 0 : prev + 1))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-sage-dark rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}
                  
                  {/* Dots Indicator */}
                  {awardImages.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {awardImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCarouselIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === carouselIndex ? 'bg-lime w-8' : 'bg-white/60 hover:bg-white/80'
                          }`}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Items Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto space-y-16">
            
            {/* Book: Understanding Excessive Teacher and Faculty Entitlement */}
            <div
              ref={(el) => (sectionRefs.current["book1"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book1")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Understanding Excessive Teacher and Faculty Entitlement: Digging at the Roots
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed mb-4">
                      Dr. Cheryl J. Craig published the book "Understanding Excessive Teacher and Faculty Entitlement: Digging at the Roots." This book, co-edited by Dr. Tara Ratnam, an independent teacher educator and researcher from India, brings researchers from diverse geographical contexts and primarily addresses educators and researchers with a spin-off to human resource management in diverse organizational settings.
                    </p>
                    <p className="text-sage-medium font-inter leading-relaxed">
                      Congratulations also go to Lobat Asadi, Salma Ali, Miguel Burgess Monroy, Kimberly Currens, Amin Davoodi, Matthew Etchells, Eunhee Park, HyeSeung Lee, Shakiba Razmeh, and Erin Singer who contributed to the chapters.
                    </p>
                  </div>
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center">
                    <img
                      src="/images/diggingroots.png"
                      alt="Understanding Excessive Teacher and Faculty Entitlement book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Book: Developing Knowledge Communities through Partnerships for Literacy */}
            <div
              ref={(el) => (sectionRefs.current["book2"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book2")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center order-2 md:order-1">
                    <img
                      src="/images/litracy.png"
                      alt="Developing Knowledge Communities through Partnerships for Literacy book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center order-1 md:order-2">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Developing Knowledge Communities through Partnerships for Literacy
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed">
                      Dr. Chestin Auzenne-Curl and Dr. Craig published the book "Developing Knowledge Communities through Partnerships for Literacy." This book, inspired by an evaluation research partnership involving professional development for writing instructors, inquires into the historical roots of research partnerships, offers unique perspectives on literacy coaching and professional development in public education, and includes uniquely divergent threads from researchers in the field.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Book: Preparing Teachers to Teach the STEM Disciplines */}
            <div
              ref={(el) => (sectionRefs.current["book3"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book3")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed mb-4">
                      Cheryl J. Craig (TAMU), Paige K. Evans (UH) and Donna W. Stokes (UH) published book, Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools. The volume provides a systematic investigation of how prospective STEM educators are cultivated to be subject matter specialists and culturally relevant teachers.
                    </p>
                    <blockquote className="border-l-4 border-lime pl-4 italic text-sage-medium font-inter">
                      "This is a remarkable book, a must read for everyone interested in STEM teacher education, science educator-scientist collaborations, teaching science as inquiry, and formal and informal learning."
                      <footer className="mt-2 text-sm not-italic font-semibold">—Zongyi Deng, Professor of Curriculum and Pedagogy, UCL Institute of Education, University College London</footer>
                    </blockquote>
                  </div>
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center">
                    <img
                      src="/images/urban.png"
                      alt="Preparing Teachers to Teach the STEM Disciplines book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Book: Truth and Knowledge in Curriculum Making */}
            <div
              ref={(el) => (sectionRefs.current["book4"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book4")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center order-2 md:order-1">
                    <img
                      src="/images/truthknow.png"
                      alt="Truth and Knowledge in Curriculum Making book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center order-1 md:order-2">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Truth and Knowledge in Curriculum Making
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed">
                      Lobat Asadi and Cheryl J. Craig co-edited the book, "Truth and Knowledge in Curriculum Making." The volume revolves around one teacher's curriculum making but speaks, through example, to many teachers' curriculum making approaches. The book demonstrates how each member of the research team thought with the same stories of the teacher and her practice in different ways. It animates how truth and knowledge are formed in educational settings through intertwining narrative inquiry, teacher knowledge and aesthetic ways of knowing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Book: Curriculum Making, Reciprocal Learning and the Best-Loved Self */}
            <div
              ref={(el) => (sectionRefs.current["book5"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book5")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Curriculum Making, Reciprocal Learning and the Best-Loved Self
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed mb-4">
                      Dr. Cheryl J. Craig published her single-authored book, "Curriculum Making, Reciprocal Learning and the Best-Loved Self." The volume captures her most recent strands of research and includes what she has learned in the national and international context as a researcher and teacher educator.
                    </p>
                    <blockquote className="border-l-4 border-lime pl-4 italic text-sage-medium font-inter">
                      "This book is impressive and timely. It makes a compelling case of how curriculum making, reciprocal learning and the best-loved self are key to enhancing professional knowledge and development globally. A vivid and thought-provoking volume that makes a significant contribution to the field."
                      <footer className="mt-2 text-sm not-italic font-semibold">—Maria Assunção Flores, University of Minho, Portugal</footer>
                    </blockquote>
                  </div>
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center">
                    <img
                      src="/images/bestloved.png"
                      alt="Curriculum Making, Reciprocal Learning and the Best-Loved Self book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Book: Cross-Disciplinary, Cross-Institutional Collaboration */}
            <div
              ref={(el) => (sectionRefs.current["book6"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book6")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center order-2 md:order-1">
                    <img
                      src="/images/learnlead.png"
                      alt="Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center order-1 md:order-2">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed">
                      Dr. Cheryl J. Craig co-edited the book, "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading," which presents the scholarship of the Faculty Academy, a consortium of teacher educators from five regional campuses. This cross-disciplinary, cross-institutional collaborative group began their association in 2002 under Cheryl Craig's direction and initially funded by the Houston Annenberg Challenge. Revolving around stories of experiences, this Faculty Academy book focuses on reciprocal learning, experiential learning, critical reflection, openness to difference, relational bonds, and authentic leadership. Special congratulations are also extended to TAMU chapter contributors, Dr. Sara Raven, Dr. Trina J. Davis, Dr. Gayle Curtis and Dr. Chestin Auzenne-Curl.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Book: Knowledge Communities in Teacher Education */}
            <div
              ref={(el) => (sectionRefs.current["book7"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("book7")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">New Book</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Knowledge Communities in Teacher Education: Sustaining Collaborative Work
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed mb-4">
                      Dr. Cheryl J. Craig, Dr. Gayle Curtis, Dr. Michaelann Kelley, Dr. P. Tim Martindell and Michael Perez (Portfolio Group) published book, "Knowledge Communities in Teacher Education: Sustaining Collaborative Work." This volume is the result of a 22-year research collaboration that began in 1998 under the leadership of Cheryl Craig and initially funded by the Houston Annenberg Challenge. The volume shows how the cross-institutional collaborative group has contributed to research on teaching and teacher education while promoting growth and change in themselves, schools, and each other.
                    </p>
                    <blockquote className="border-l-4 border-lime pl-4 italic text-sage-medium font-inter">
                      "This book is a treasure for those supporting intellectual knowledge generation and communication in school-based/cross-institutional settings. There is no knowledge community equivalent for practical content, theoretical significance, and duration."
                      <footer className="mt-2 text-sm not-italic font-semibold">—F. Michael Connelly, Professor Emeritus, University of Toronto</footer>
                    </blockquote>
                  </div>
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center">
                    <img
                      src="/images/colabwork.png"
                      alt="Knowledge Communities in Teacher Education book cover"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* AERA Awards */}
            <div
              ref={(el) => (sectionRefs.current["awards"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("awards")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-gradient-to-br from-lime/10 via-white to-lime/5 border-2 border-lime/30 rounded-2xl overflow-hidden shadow-lg">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <Award className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">Award News</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Dr. Craig Makes AERA History, Wins Two Awards
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed mb-6">
                      Dr. Cheryl J. Craig made history at this year's American Educational Research Association annual meeting as the first person to win two prestigious awards from AERA. Craig, professor in the Department of Teaching, Learning and Culture, was selected as a recipient of AERA Division K Teaching and Teacher Education's 2021 Legacy Award and the 2021 Exemplary Research in Teaching and Teacher Education Award.
                    </p>
                    <a
                      href="https://education.tamu.edu/dr-craig-makes-aera-history-wins-two-awards/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Read More</span>
                    </a>
                  </div>
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center">
                    <img
                      src="/images/win.png"
                      alt="AERA Awards"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* KBTX Interview */}
            <div
              ref={(el) => (sectionRefs.current["interview"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("interview")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <Video className="w-6 h-6 text-lime" />
                      <span className="text-sm font-semibold text-lime uppercase tracking-wide">Media Interview</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                      Interview with KBTX-TV
                    </h3>
                    <p className="text-sage-medium font-inter leading-relaxed mb-6">
                      A new study led by a Texas A&M research team shows that the impact that high school teachers have on students carries on into college and beyond. Dr. Cheryl Craig interviewed students in the study. She joined us on First News at Four Monday to tell us more.
                    </p>
                    <a
                      href="https://www.kbtx.com/content/news/New-Texas-AM-led-study-shows-importance-of-high-school-teachers-506344141.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-4 py-3 rounded-full transition-all duration-300 hover:scale-105 w-auto"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Go to the Interview Video</span>
                    </a>
                  </div>
                  <div className="bg-sage-light/30 p-8 lg:p-12 flex items-center justify-center">
                    <img
                      src="/images/interview.png"
                      alt="KBTX Interview"
                      className="w-full max-w-sm rounded-lg shadow-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Transform Lives News Release */}
            <div
              ref={(el) => (sectionRefs.current["transform"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("transform")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-white border-2 border-sage-light rounded-2xl overflow-hidden hover:border-lime transition-all duration-500 shadow-md">
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-4">
                    <Newspaper className="w-6 h-6 text-lime" />
                    <span className="text-sm font-semibold text-lime uppercase tracking-wide">News Release</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark mb-4">
                    News Release from Transform Lives
                  </h3>
                  <blockquote className="border-l-4 border-lime pl-6 py-4 mb-6 text-xl font-merriweather italic text-sage-dark">
                    "HIS TEACHERS TOOK THE <em>IN LOCO PARENTIS</em> ROLES. THIS IS SOMETHING WE NEED TO DO MORE IN TEACHER EDUCATION. WE NEED TO REALIZE THAT IF, FOR WHATEVER REASON A PARENT MAY NOT HAVE DONE WHAT THEY NEEDED TO DO, TEACHERS STEP INTO THIS ROLE. IT'S ABOUT DOING WHAT THE WISEST AND MOST POSITIVE PARENT WOULD DO."
                  </blockquote>
                  <a
                    href="http://transform.tamu.edu/news/teachers-undervalued-incredibly-valuable"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Read more</span>
                  </a>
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

export default NewsPress;
