import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Calendar, Users, ChevronDown, ChevronUp } from "lucide-react";

const BooksEdited = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [showAllEarlier, setShowAllEarlier] = useState(false);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    Object.keys(sectionRefs.current).forEach((key) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections((prev) => new Set(prev).add(key));
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );

      if (sectionRefs.current[key]) {
        observer.observe(sectionRefs.current[key]!);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [showAllRecent, showAllEarlier]);

  const scrollToRecent = () => {
    document.getElementById('recent-books')?.scrollIntoView({ behavior: 'smooth' });
  };

  const recentBooks = [
    {
      year: "2025",
      title: "Narrative Inquiries into Becoming a Teacher: Historical to Contemporary Perspectives",
      editors: "Craig, C. J., Norton Silk, M., & Ali, S.",
      publisher: "Emerald Publishing",
      volume: null,
    },
    {
      year: "2024",
      title: "A Pedagogical View of the COVID-19 Pandemic: International Perspectives, Experiences, and Analysis",
      editors: "Kane, R., Craig, C. J., & Mena, J.",
      publisher: "Brill Publishing",
      volume: null,
    },
    {
      year: "2024",
      title: "After Excessive Teacher and Faculty Entitlement: Expanding the Space for Healing and Human Flourishing",
      editors: "Ratnam, T., & Craig, C. J.",
      publisher: "Emerald Publishing Limited",
      volume: null,
    },
    {
      year: "2023",
      title: "Drawn to the Flame: Stories of Teacher Burnout",
      editors: "Singer, E., Etchells, M., & Craig, C. J.",
      publisher: "Emerald Publishing Limited",
      volume: null,
    },
    {
      year: "2023",
      title: "Studying Teaching and Teacher Education: ISATT 40th Anniversary Yearbook",
      editors: "Craig, C. J., Mena, J., & Kane, R. G.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 44",
    },
    {
      year: "2023",
      title: "Approaches to Teaching and Teacher Education: ISATT 40th Anniversary Yearbook",
      editors: "Craig, C. J., Mena, J., & Kane, R. G.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 43",
    },
    {
      year: "2023",
      title: "Teaching and Teacher Education in International Contexts: ISATT 40th Anniversary Yearbook",
      editors: "Craig, C. J., Mena, J., & Kane, R. G.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 42",
    },
    {
      year: "2023",
      title: "Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook",
      editors: "Craig, C. J., Mena, J., & Kane, R. G.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 41",
    },
    {
      year: "2022",
      title: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
      editors: "Craig, C. J., McDonald, D., & Curtis, G.",
      publisher: "Palgrave Macmillan",
      volume: "Faculty Academy Group book with Portfolio Group contributions",
    },
    {
      year: "2022",
      title: "A Life of Optimism: Selected Works of Miriam Ben-Peretz",
      editors: "Orland-Barak, L., Flores, M. A., Guberman, A., & Craig, C. J.",
      publisher: "Brill",
      volume: null,
    },
  ];

  const earlierBooks = [
    {
      year: "2021",
      title: "Understanding Excessive Teacher and Faculty Entitlement: Digging at the Roots",
      editors: "Ratnam, T., & Craig, C. J.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 38",
    },
    {
      year: "2021",
      title: "Developing Knowledge Communities through Partnerships for Literacy",
      editors: "Auzenne-Curl, C., & Craig, C. J.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 37 (Writers in the Schools project book)",
    },
    {
      year: "2021",
      title: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "Craig, C. J., Evans, P., & Stokes, D.",
      publisher: "Emerald Publishing Limited",
      volume: "Advances in Research on Teaching, Vol. 35 (teachHOUSTON book)",
    },
    {
      year: "2020",
      title: "Cross-Disciplinary, Cross Institutional Collaboration in Teaching and Teacher Education: Cases of Learning While Leading",
      editors: "Craig, C. J., Turchi, L., & McDonald, D.",
      publisher: "Palgrave Macmillan",
      volume: "Portfolio Group book",
    },
    {
      year: "2016",
      title: "The Career Trajectories of English Language Teachers",
      editors: "Craig, C. J., & Haworth, P.",
      publisher: "Symposium Books",
      volume: null,
    },
    {
      year: "2015",
      title: "Inside the Role of the Dean: International Perspectives on Leading in Higher Education",
      editors: "Craig, C. J., Clift, R., Loughran, J., & Mills, G.",
      publisher: "Routledge Press",
      volume: null,
    },
    {
      year: "2013",
      title: "Issues in Education: Investigating the Clinical Field-based Experience Practical and Pedagogical Practices of Candidates, Teachers, and Teacher Educators",
      editors: "Craig, C. J., & Gallavan, N. P.",
      publisher: "Association of Teacher Educators",
      volume: null,
    },
    {
      year: "2013",
      title: "From Teacher Thinking to Teachers and Teaching: The Evolution of a Research Community",
      editors: "Craig, C. J., Meijer, P., & Broeckmans, J.",
      publisher: "Emerald Publishing",
      volume: "ISATT Yearbook",
    },
    {
      year: "2011",
      title: "Valuing Diversity that is Honest, Natural, Authentic, and Holistic: Cultural Competence in P-12 Classrooms, Schools, and Higher Education",
      editors: "Gallavan, N. P., & Craig, C. J.",
      publisher: "Routledge",
      volume: null,
    },
    {
      year: "2011",
      title: "Cultivating Curious and Creative Minds: The Role of Teachers and Teacher Educators (Part II)",
      editors: "Craig, C. J., & Deretchin, L.",
      publisher: "Rowman & Littlefield Association of Teacher Educators",
      volume: null,
    },
    {
      year: "2010",
      title: "Cultivating Curious and Creative Minds: The Role of Teachers and Teacher Educators (Part I)",
      editors: "Craig, C. J., & Deretchin, L.",
      publisher: "Rowman & Littlefield Association of Teacher Educators",
      volume: null,
    },
    {
      year: "2009",
      title: "Teacher Learning in Small Group Settings",
      editors: "Craig, C. J., & Deretchin, L.",
      publisher: "Rowman & Littlefield Association of Teacher Educators",
      volume: "Teacher Education Yearbook XVII",
    },
    {
      year: "2008",
      title: "Imagining a Renaissance in Teacher Education",
      editors: "Craig, C. J., & Deretchin, L.",
      publisher: "Rowman & Littlefield/Association of Teacher Educators",
      volume: "Teacher Education Yearbook XVI",
    },
    {
      year: "2007",
      title: "International Research on the Impact of Accountability Systems",
      editors: "Deretchin, L., & Craig, C. J.",
      publisher: "Rowman & Littlefield/Association of Teacher Educators",
      volume: "Teacher Education Yearbook XV",
    },
  ];

  const displayedRecentBooks = showAllRecent ? recentBooks : recentBooks.slice(0, 6);
  const displayedEarlierBooks = showAllEarlier ? earlierBooks : earlierBooks.slice(0, 5);

  const bookCovers = [
    "/images/book1.png",
    "/images/book2.png",
    "/images/book3.png",
    "/images/book4.png",
    "/images/book5.png",
    "/images/book6.png",
    "/images/book7.png",
    "/images/book8.png",
    "/images/book9.png",
    "/images/book10.png"
  ];

  // Earlier books covers - skipping book7 (index 6) and book9 (index 8)
  const earlierBookCovers: (string | null)[] = [
    "/images/earBook1.png",   // index 0
    "/images/earBook2.png",   // index 1
    "/images/earBook3.png",   // index 2
    "/images/earBook4.png",   // index 3
    "/images/earBook5.png",   // index 4
    "/images/earBook6.png",   // index 5
    null,       // index 6 - skip (book7)
    "/images/earBook8.png",   // index 7
    null,       // index 8 - skip (book9)
    "/images/earBook10.png",  // index 9
    "/images/earBook11.png",  // index 10
    "/images/earBook12.png",  // index 11
    "/images/earBook13.png",  // index 12
    "/images/earBook14.png",  // index 13
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        {/* Background Image with Parallax Effect */}
        <div 
          className="absolute inset-0 bg-cover opacity-60 transition-transform duration-1000"
          style={{ 
            backgroundImage: `url(/images/hero-bg.jpg)`,
            backgroundPosition: 'center 40%',
            transform: 'translateZ(0)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/70 via-sage-dark/85 to-sage-dark/90" />
        
        {/* Content */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="w-24 h-24 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-8 shadow-soft">
              <BookOpen className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Books <span className="text-lime italic">(Edited)</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Cheryl J. Craig has co-edited numerous scholarly volumes that advance the fields of teacher education, curriculum studies, and narrative inquiry.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed font-inter max-w-3xl mx-auto">
              Her editorial work brings together leading voices across continents to reimagine teaching and learning.
            </p>
            <Button 
              onClick={scrollToRecent}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              View Recent Volumes →
            </Button>
          </div>
        </div>
      </section>
      {/* 2️⃣ Recent Edited Books (2022–2025) */}
      <section id="recent-books" className="py-24 bg-gradient-to-br from-white via-sage-light/30 to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['recent-header'] = el)}
              className={`text-center mb-16 transition-all duration-700 ${
                visibleSections.has('recent-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark mb-4">
                Recent Edited Books <span className="text-lime">(2022–2025)</span>
              </h2>
              <p className="text-lg text-sage-medium max-w-2xl mx-auto font-inter">
                Latest collaborative volumes shaping contemporary teacher education and narrative inquiry research
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedRecentBooks.map((book, displayIndex) => {
                const originalIndex = recentBooks.findIndex(b => b.title === book.title && b.year === book.year);
                return (
                <div
                  key={originalIndex}
                  ref={(el) => (sectionRefs.current[`recent-book-${originalIndex}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-2xl p-6 hover:border-lime hover:shadow-card transition-all duration-500 hover:-translate-y-2 group ${
                    visibleSections.has(`recent-book-${originalIndex}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${displayIndex * 100}ms` }}
                >
                  {/* Book Cover - Larger Size */}
                  <div className="w-full h-64 rounded-xl mb-5 overflow-hidden bg-sage-light/20 border-2 border-sage-light/30 group-hover:border-lime transition-all duration-300 shadow-md">
                    <img
                      src={bookCovers[originalIndex]}
                      alt={book.title}
                      className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.parentElement!.innerHTML = `
                          <div class="w-full h-full bg-gradient-to-br from-sage-dark/20 to-lime/20 flex items-center justify-center">
                            <svg class="w-16 h-16 text-lime/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                            </svg>
                          </div>
                        `;
                      }}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-lime font-semibold font-inter">
                      <Calendar className="w-4 h-4" />
                      <span>{book.year}</span>
                    </div>
                    
                    <h3 className="text-lg font-merriweather font-bold text-sage-dark leading-tight group-hover:text-lime transition-colors line-clamp-3 min-h-[4.5rem]">
                      {book.title}
                    </h3>
                    
                    <div className="flex items-start gap-2 text-sm text-sage-medium font-inter">
                      <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{book.editors}</span>
                    </div>
                    
                    {book.volume && (
                      <p className="text-xs text-sage-medium italic font-inter">
                        {book.volume}
                      </p>
                    )}
                    
                    <p className="text-xs text-sage-medium font-inter pt-2 border-t border-sage-light">
                      {book.publisher}
                    </p>
                  </div>
                </div>
              );
              })}
            </div>
            {recentBooks.length > 6 && (
              <div className="text-center mt-12">
                <Button
                  onClick={() => setShowAllRecent(!showAllRecent)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllRecent ? (
                    <>
                      <ChevronUp className="w-5 h-5 mr-2" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-5 h-5 mr-2" />
                      See More ({recentBooks.length - 6} more)
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
      {/* 3️⃣ Earlier Edited Volumes (pre-2022) */}
      <section className="py-24 bg-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['earlier-header'] = el)}
              className={`text-center mb-16 transition-all duration-700 ${
                visibleSections.has('earlier-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-white mb-4">
                Earlier Edited Volumes <span className="text-lime">(2007–2021)</span>
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto font-inter">
                Foundational collaborative works that established frameworks for international teacher education research
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {displayedEarlierBooks.map((book, displayIndex) => {
                const originalIndex = earlierBooks.findIndex(b => b.title === book.title && b.year === book.year);
                const bookCover = earlierBookCovers[originalIndex];
                return (
                <div
                  key={originalIndex}
                  ref={(el) => (sectionRefs.current[`earlier-book-${originalIndex}`] = el)}
                  className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-lime/50 hover:bg-white/10 transition-all duration-500 ${
                    visibleSections.has(`earlier-book-${originalIndex}`) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${displayIndex * 150}ms` }}
                >
                  <div className="flex items-start gap-4">
                    {bookCover ? (
                      <div className="flex-shrink-0 w-24 h-32 rounded-lg overflow-hidden bg-white/10 border border-white/20">
                        <img
                          src={bookCover}
                          alt={book.title}
                          className="w-full h-full object-contain bg-white"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-xl bg-lime/10 border-2 border-lime/30 flex items-center justify-center">
                          <span className="text-lg font-merriweather font-bold text-lime">{book.year}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-lime font-semibold font-inter mb-1">
                        <Calendar className="w-4 h-4" />
                        <span>{book.year}</span>
                      </div>
                      <h3 className="text-lg font-merriweather font-bold text-white leading-tight">
                        {book.title}
                      </h3>
                      <div className="flex items-start gap-2 text-xs text-white/80 font-inter">
                        <Users className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <span>{book.editors}</span>
                      </div>
                      {book.volume && (
                        <p className="text-xs text-lime/80 italic font-inter">
                          {book.volume}
                        </p>
                      )}
                      <p className="text-xs text-white/70 font-inter pt-2 border-t border-white/10">
                        {book.publisher}
                      </p>
                    </div>
                  </div>
                </div>
              );
              })}
            </div>
            {earlierBooks.length > 5 && (
              <div className="text-center mt-12">
                <Button
                  onClick={() => setShowAllEarlier(!showAllEarlier)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllEarlier ? (
                    <>
                      <ChevronUp className="w-5 h-5 mr-2" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-5 h-5 mr-2" />
                      See More ({earlierBooks.length - 5} more)
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
      {/* 4️⃣ Series Editorship & Ongoing Work */}
      <section className="py-24 bg-gradient-to-br from-sage-light via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['editorship'] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has('editorship') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="bg-white border-2 border-lime/20 rounded-3xl p-12 shadow-card">
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-6 text-center">
                  Editorial Leadership
                </h2>
                <div className="space-y-4 text-sage-dark/90 leading-relaxed font-inter">
                  <p className="text-lg">
                    Dr. Craig serves as <span className="text-lime font-semibold">Series Editor for Advances in Research on Teaching</span> (Emerald Publishing), an influential international series that publishes volumes on teacher education, narrative inquiry, and curriculum studies.
                  </p>
                  <p className="text-lg">
                    Through this role, she continues to mentor scholars and shape emerging directions in educational research.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 5️⃣ Reflections Section (Closing) */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-medium to-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div 
            ref={(el) => (sectionRefs.current['reflections'] = el)}
            className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              visibleSections.has('reflections') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-xl lg:text-2xl text-white/90 mb-10 leading-relaxed font-inter italic">
              "Across her editorial career, Dr. Craig has brought together global scholars to explore complex educational challenges through narrative, reflection, and collaboration."
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter">
              Her edited volumes continue to inspire researchers and practitioners worldwide.
            </p>
            <Button 
              asChild
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              <Link to="/research/book-chapters">
                Explore Book Chapters →
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BooksEdited;