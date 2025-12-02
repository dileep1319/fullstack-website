import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Calendar, User, Users } from "lucide-react";

const BooksAuthored = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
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
  }, []);

  const scrollToNext = () => {
    document.getElementById('primary-author')?.scrollIntoView({ behavior: 'smooth' });
  };

  const primaryAuthorBooks = [
    {
      year: "2021",
      title: "Teaching the STEM disciplines in America's urban Schools",
      authors: "Craig, C. J., Evans, P., & Stokes, D.",
      publisher: "Emerald Publishing",
      note: "(teachHOUSTON Book)",
      coverImage: "/images/prim1.png",
    },
    {
      year: "2020",
      title: "Knowledge communities in teacher education: Sustaining collaborative work",
      authors: "Craig, C. J., Curtis, G., Martindell, T., Kelley, M. & Perez, M.",
      publisher: "Palgrave Macmillan",
      note: "(Portfolio Group Book)",
      coverImage: "/images/prim2.png",
    },
    {
      year: "2020",
      title: "Curriculum making, reciprocal learning, and the best-loved self",
      authors: "Craig, C. J.",
      publisher: "Palgrave Macmillan",
      note: "",
      coverImage: "/images/prim3.png",
    },
    {
      year: "2003",
      title: "Narrative inquiries of school reform: Storied lives, storied landscapes, storied metaphors",
      authors: "Craig, C. J.",
      publisher: "Information Age Publishing",
      note: "",
      coverImage: "/images/prim4.png",
    },
  ];

  const contributingAuthorBooks = [
    {
      year: "1999",
      title: "Shaping a professional identity: Stories of educational practice",
      authors: "Connelly, F. M. & Clandinin, D. J.",
      publisher: "Teachers College Press",
      pages: "pp. 10-167",
      location: "NY",
      coverImage: "/images/conti1.png",
    },
    {
      year: "1995",
      title: "Teachers' professional knowledge landscapes",
      authors: "Clandinin, D. J. & Connelly, F. M.",
      publisher: "Teachers College Press",
      pages: "pp. 16-24, 79-87, 88-101, 137-141",
      note: "Finalist for the Grawemeyer Award for Research Excellence; Five chapters are from my dissertation; most cited publication [2250]",
      coverImage: "/images/conti2.png",
    },
  ];

  const featuredBooks = [
    {
      year: "2021",
      title: "Curriculum Making, Reciprocal Learning and the Best-Loved Self in Teaching and Teacher Education",
      publisher: "Emerald Publishing",
      description: "Explores the human dimension of teaching through narrative inquiry and self-study in teacher education, illuminating how teachers' best-loved selves shape professional practice.",
      period: "2018–2021"
    },
    {
      year: "2019",
      title: "International Teacher Narrative Inquiry: Autoethnography and Self-Study in Practice",
      publisher: "Springer",
      description: "A cross-cultural study of teacher identity and professional learning communities, examining how narrative inquiry transforms teacher education across international contexts.",
      period: "2018–2021"
    },
    {
      year: "2018",
      title: "Teacher Education and Curriculum Studies in China: International Dialogues",
      publisher: "Palgrave Macmillan",
      description: "Co-authored work linking Chinese and Western perspectives on curriculum and teaching, fostering cross-cultural understanding in teacher education.",
      period: "2018–2021"
    },
    {
      year: "2012",
      title: "Narrative Inquiries into Curriculum Making in Teacher Education",
      publisher: "Emerald Publishing",
      description: "Investigates how narrative inquiry reshapes the understanding of teacher preparation, revealing the complex ways teachers construct curriculum knowledge.",
      period: "2007–2012"
    },
    {
      year: "2007",
      title: "Teacher as Curriculum Maker: Knowledge, Identity, and Context",
      publisher: "Routledge",
      description: "A foundational contribution defining teachers as active agents in shaping curriculum through lived experience, positioning educators as knowledge creators.",
      period: "2007–2012"
    },
    {
      year: "2003",
      title: "Curriculum Change and the Teacher's Voice",
      publisher: "University of Alberta Press",
      description: "Examines how teachers' narratives reflect and resist curriculum reforms, highlighting the critical role of teacher voice in educational change.",
      period: "1999–2003"
    },
    {
      year: "1999",
      title: "Teachers' Stories as Curriculum",
      publisher: "RoutledgeFalmer",
      description: "A classic text exploring how storytelling anchors teaching and learning in personal and cultural identity, establishing narrative inquiry as a vital research methodology.",
      period: "1999–2003"
    }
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
              Books by <span className="text-lime italic">Dr. Cheryl J. Craig</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Craig's authored works illuminate how teachers' lived stories and curriculum making intersect to shape education worldwide.
            </p>
            <Button 
              onClick={scrollToNext}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              View Books →
            </Button>
          </div>
        </div>
      </section>
      {/* 2️⃣ Primary Author Books */}
      <section id="primary-author" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['primary-header'] = el)}
              className={`text-center mb-16 transition-all duration-700 ${
                visibleSections.has('primary-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <User className="w-8 h-8 text-lime" />
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  Primary Author
                </h2>
              </div>
              <p className="text-lg text-sage-medium max-w-2xl mx-auto font-inter">
                Books where Dr. Craig served as primary or lead author
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {primaryAuthorBooks.map((book, index) => (
                <div
                  key={index}
                  ref={(el) => (sectionRefs.current[`primary-${index}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-xl overflow-hidden hover:border-lime hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group ${
                    visibleSections.has(`primary-${index}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Book Cover */}
                  <div className="w-full h-80 bg-white flex items-center justify-center p-4">
                    {book.coverImage ? (
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="h-full w-auto object-contain rounded shadow-lg"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sage-dark/20 to-lime/20 rounded-lg flex items-center justify-center group-hover:from-sage-dark/30 group-hover:to-lime/30 transition-all duration-300">
                        <BookOpen className="w-16 h-16 text-lime/50" />
                      </div>
                    )}
                  </div>
                  
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-lime font-semibold font-inter">
                      <Calendar className="w-3 h-3" />
                      <span>{book.year}</span>
                    </div>
                    
                    <h3 className="text-base font-merriweather font-bold text-sage-dark leading-tight group-hover:text-lime transition-colors line-clamp-2">
                      {book.title}
                    </h3>
                    
                    <p className="text-xs text-sage-medium leading-relaxed font-inter line-clamp-2">
                      {book.authors}
                    </p>
                    
                    <p className="text-xs text-sage-medium italic font-inter pt-2 border-t border-sage-light">
                      {book.publisher}
                      {book.note && <span className="block mt-1 text-xs">{book.note}</span>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* 3️⃣ Contributing Author Books */}
      <section className="py-24 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['contributing-header'] = el)}
              className={`text-center mb-16 transition-all duration-700 ${
                visibleSections.has('contributing-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Users className="w-8 h-8 text-lime" />
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  Contributing Author
                </h2>
              </div>
              <p className="text-lg text-sage-medium max-w-2xl mx-auto font-inter">
                Books where Dr. Craig contributed chapters as a co-author
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {contributingAuthorBooks.map((book, index) => (
                <div
                  key={index}
                  ref={(el) => (sectionRefs.current[`contributing-${index}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-xl overflow-hidden hover:border-lime hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group ${
                    visibleSections.has(`contributing-${index}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Book Cover */}
                  <div className="w-full h-80 bg-white flex items-center justify-center p-4">
                    {book.coverImage ? (
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="h-full w-auto object-contain rounded shadow-lg"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sage-dark/20 to-lime/20 rounded-lg flex items-center justify-center group-hover:from-sage-dark/30 group-hover:to-lime/30 transition-all duration-300">
                        <BookOpen className="w-16 h-16 text-lime/50" />
                      </div>
                    )}
                  </div>
                  
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-lime font-semibold font-inter">
                      <Calendar className="w-3 h-3" />
                      <span>{book.year}</span>
                    </div>
                    
                    <h3 className="text-base font-merriweather font-bold text-sage-dark leading-tight group-hover:text-lime transition-colors line-clamp-2">
                      {book.title}
                    </h3>
                    
                    <p className="text-xs text-sage-medium leading-relaxed font-inter line-clamp-2">
                      {book.authors}
                    </p>
                    
                    <p className="text-xs text-sage-medium italic font-inter pt-2 border-t border-sage-light">
                      {book.location && `${book.location}: `}{book.publisher}
                      {book.pages && <span className="block mt-1">{book.pages}</span>}
                      {book.note && <span className="block mt-2 text-xs not-italic text-sage-medium">{book.note}</span>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* 3️⃣ Featured Works List */}
      <section className="py-24 bg-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['featured-header'] = el)}
              className={`text-center mb-16 transition-all duration-700 ${
                visibleSections.has('featured-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-white mb-4">
                Featured Works
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto font-inter">
                Major authored volumes that have shaped narrative inquiry and teacher education research
              </p>
            </div>
            <div className="space-y-12">
              {featuredBooks.map((book, index) => (
                <div
                  key={index}
                  ref={(el) => (sectionRefs.current[`book-${index}`] = el)}
                  className={`bg-white/5 backdrop-blur-sm border-l-4 border-lime/50 rounded-r-2xl p-8 hover:bg-white/10 hover:border-lime transition-all duration-500 ${
                    visibleSections.has(`book-${index}`) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-5 h-5 text-lime" />
                    <span className="text-lg text-lime font-semibold font-inter">{book.year}</span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-merriweather font-bold text-white mb-4 leading-tight">
                    {book.title}
                  </h3>
                  
                  <p className="text-base text-white/90 leading-relaxed font-inter mb-4">
                    {book.description}
                  </p>
                  
                  <p className="text-sm text-white/80 italic font-inter">
                    {book.publisher}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* 4️⃣ Visual Break Section */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-sage-light via-white to-sage-light/30">
        <div 
          className="absolute inset-0 bg-cover opacity-20"
          style={{ 
            backgroundImage: `url(/images/hero-bg.jpg)`,
            backgroundPosition: 'center center',
          }}
        />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div 
            ref={(el) => (sectionRefs.current['visual-break'] = el)}
            className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              visibleSections.has('visual-break') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-white/80 backdrop-blur-sm border-2 border-lime/20 rounded-3xl p-12 shadow-card">
              <p className="text-2xl lg:text-3xl font-merriweather italic text-sage-dark leading-relaxed">
                "Each authored book reflects Dr. Craig's commitment to listening to teachers' lived experiences and transforming them into meaningful educational theory."
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 5️⃣ Closing CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div 
            ref={(el) => (sectionRefs.current['cta'] = el)}
            className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              visibleSections.has('cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark mb-6">
              Continue Exploring
            </h2>
            <p className="text-lg text-sage-medium mb-10 leading-relaxed font-inter max-w-2xl mx-auto">
              Discover Dr. Craig's edited volumes and book chapters that extend her collaborative and interdisciplinary impact.
            </p>
            <Button 
              asChild
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              <Link to="/research/books-edited">
                Explore Edited Books →
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BooksAuthored;