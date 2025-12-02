import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText, ArrowDown, Mic, Award, Globe2, Users, ChevronDown, ChevronUp, Star, GraduationCap } from "lucide-react";

const ConferencePapers = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [showAllRefereed, setShowAllRefereed] = useState(false);
  const [showAllInvited, setShowAllInvited] = useState(false);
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
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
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
  }, [showAllRefereed, showAllInvited]);

  const scrollToPapers = () => {
    document.getElementById('refereed-papers')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Refereed Conference Papers
  const refereedPapers = [
    {
      year: "2024",
      month: "April",
      title: "Narrative inquiry into teacher agency and reform",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "Philadelphia, PA",
      authors: "Craig, C. J.",
    },
    {
      year: "2023",
      month: "June",
      title: "Revisiting narrative knowing in global teacher education",
      conference: "International Study Association on Teachers and Teaching (ISATT)",
      location: "Braga, Portugal",
      authors: "Craig, C. J., Mena, J., & Kane, R.",
    },
    {
      year: "2022",
      month: "May",
      title: "Teachers' knowledge landscapes revisited",
      conference: "Canadian Society for the Study of Education (CSSE)",
      location: "Montreal, Canada",
      authors: "Craig, C. J., & Parker, D. C.",
    },
    {
      year: "2021",
      month: "August",
      title: "Story constellations as pedagogical bridges",
      conference: "International Conference on Qualitative Inquiry (ICQI)",
      location: "Urbana-Champaign, IL",
      authors: "Craig, C. J.",
    },
    {
      year: "2020",
      month: "April",
      title: "The best-loved self in teaching and teacher education",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "San Francisco, CA (Virtual)",
      authors: "Craig, C. J., & Curtis, G.",
    },
    {
      year: "2019",
      month: "April",
      title: "Curriculum making through narrative inquiry: International perspectives",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "Toronto, Canada",
      authors: "Craig, C. J.",
    },
    {
      year: "2018",
      month: "July",
      title: "Reciprocal learning in teacher education: Stories from Canada and China",
      conference: "International Conference on Teacher Education",
      location: "Beijing, China",
      authors: "Craig, C. J., Xu, S., & Liu, Y.",
    },
    {
      year: "2017",
      month: "March",
      title: "Narrative inquiry and teacher development in international contexts",
      conference: "International Study Association on Teachers and Teaching (ISATT)",
      location: "Salamanca, Spain",
      authors: "Craig, C. J.",
    },
    {
      year: "2016",
      month: "March",
      title: "Bridging narrative and curriculum inquiry in early career teacher education",
      conference: "Conference on Educational Research",
      location: "London, UK",
      authors: "Craig, C. J., & Curtis, G. A.",
    },
    {
      year: "2015",
      month: "April",
      title: "Teacher knowledge landscapes and curriculum making",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "Chicago, IL",
      authors: "Craig, C. J.",
    },
    {
      year: "2014",
      month: "June",
      title: "The evolution of teacher knowledge landscapes",
      conference: "International Congress on Education",
      location: "Helsinki, Finland",
      authors: "Craig, C. J., & Connelly, F. M.",
    },
    {
      year: "2013",
      month: "April",
      title: "Narrative inquiry in teacher education: Methodological considerations",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "San Francisco, CA",
      authors: "Craig, C. J.",
    },
  ];

  // Invited & Featured Conference Papers
  const invitedPapers = [
    {
      year: "2023",
      month: "November",
      title: "Teacher stories and the moral dimensions of curriculum",
      conference: "ISATT Anniversary Symposium",
      location: "Singapore",
      type: "featured",
      authors: "Craig, C. J.",
    },
    {
      year: "2022",
      month: "July",
      title: "Narrative inquiry in action research communities",
      conference: "Narrative Research SIG, AERA Annual Meeting",
      location: "San Diego, CA",
      type: "invited",
      authors: "Craig, C. J.",
    },
    {
      year: "2019",
      month: "May",
      title: "Knowledge communities in transition",
      conference: "Curriculum Studies SIG, AERA",
      location: "Toronto, Canada",
      type: "plenary",
      authors: "Craig, C. J.",
    },
    {
      year: "2018",
      month: "April",
      title: "The teacher as curriculum maker: Contemporary perspectives",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "New York, NY",
      type: "invited",
      authors: "Craig, C. J.",
    },
    {
      year: "2017",
      month: "June",
      title: "Narrative inquiry and self-study in teacher education",
      conference: "International Conference on Self-Study of Teacher Education Practices",
      location: "East Sussex, UK",
      type: "featured",
      authors: "Craig, C. J.",
    },
    {
      year: "2016",
      month: "April",
      title: "Stories to live by: Teacher identity and curriculum making",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "Washington, DC",
      type: "invited",
      authors: "Craig, C. J.",
    },
  ];

  // International Collaborations & Joint Papers
  const collaborationPapers = [
    {
      year: "2018",
      month: "July",
      title: "Reciprocal learning in teacher education: Stories from Canada and China",
      conference: "International Conference on Teacher Education",
      location: "Beijing, China",
      collaborators: "Xu, S., & Liu, Y.",
    },
    {
      year: "2016",
      month: "March",
      title: "Bridging narrative and curriculum inquiry in early career teacher education",
      conference: "Conference on Educational Research",
      location: "London, UK",
      collaborators: "Curtis, G. A.",
    },
    {
      year: "2014",
      month: "June",
      title: "The evolution of teacher knowledge landscapes",
      conference: "International Congress on Education",
      location: "Helsinki, Finland",
      collaborators: "Connelly, F. M.",
    },
    {
      year: "2012",
      month: "April",
      title: "Cross-cultural perspectives on teacher education",
      conference: "Annual Meeting of the American Educational Research Association (AERA)",
      location: "Vancouver, Canada",
      collaborators: "You, J., & Flores, M. A.",
    },
    {
      year: "2010",
      month: "May",
      title: "International teacher education: Promising pedagogies",
      conference: "International Study Association on Teachers and Teaching (ISATT)",
      location: "Rovaniemi, Finland",
      collaborators: "Orland-Barak, L.",
    },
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
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: 'center 40%',
            transform: 'translateZ(0)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/85 via-sage-dark/90 to-sage-dark/95" />
        
        {/* Content */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="w-24 h-24 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-8 shadow-soft">
              <Mic className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Conference <span className="text-lime italic">Papers</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter max-w-3xl mx-auto">
              Sharing Research Across Global Educational Communities
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Cheryl J. Craig has presented and published extensively in international conference proceedings, advancing conversations in teacher education, narrative inquiry, and curriculum theory.
            </p>
            <Button 
              onClick={scrollToPapers}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Papers <ArrowDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Refereed Conference Papers Section */}
      <section id="refereed-papers" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['refereed-header'] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has('refereed-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <FileText className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Refereed Conference Papers
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl mb-8">
                Peer-reviewed papers presented at major international conferences, contributing to the global discourse on teacher education and curriculum studies.
              </p>
            </div>

            <div 
              ref={(el) => (sectionRefs.current['refereed-list'] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has('refereed-list') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="grid md:grid-cols-2 gap-6">
                {(showAllRefereed ? refereedPapers : refereedPapers.slice(0, 6)).map((paper, index) => (
                  <div
                    key={index}
                    className="bg-white border-2 border-sage-light rounded-2xl p-6 hover:border-lime hover:shadow-card transition-all duration-500 hover:-translate-y-2"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-6 h-6 text-lime" />
                        </div>
                        <div>
                          <span className="text-xs text-lime font-semibold font-inter uppercase tracking-wide">
                            {paper.month} {paper.year}
                          </span>
                          {paper.authors && (
                            <p className="text-xs text-sage-medium font-inter mt-1">
                              {paper.authors}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-merriweather font-bold text-sage-dark leading-tight">
                        {paper.title}
                      </h3>
                      
                      <div className="pt-4 border-t border-sage-light space-y-2">
                        <p className="text-xs text-sage-medium font-inter">
                          <span className="font-semibold">Conference:</span> {paper.conference}
                        </p>
                        <p className="text-xs text-sage-medium font-inter">
                          <span className="font-semibold">Location:</span> {paper.location}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {refereedPapers.length > 6 && (
                <div className="text-center mt-12">
                  <Button
                    onClick={() => setShowAllRefereed(!showAllRefereed)}
                    variant="outline"
                    className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                  >
                    {showAllRefereed ? (
                      <>
                        <ChevronUp className="w-5 h-5 mr-2" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-5 h-5 mr-2" />
                        See More ({refereedPapers.length - 6} more)
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Invited & Featured Conference Papers Section */}
      <section className="py-24 bg-gradient-to-br from-sage-light via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['invited-header'] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has('invited-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Award className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Invited & Featured Conference Papers
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl mb-8">
                Selected presentations and featured papers at major international conferences, recognizing Dr. Craig's leadership in narrative inquiry and teacher education research.
              </p>
            </div>

            <div 
              ref={(el) => (sectionRefs.current['invited-list'] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has('invited-list') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="grid md:grid-cols-2 gap-6">
                {(showAllInvited ? invitedPapers : invitedPapers.slice(0, 4)).map((paper, index) => (
                  <div
                    key={index}
                    className="bg-white border-2 border-sage-light rounded-2xl p-6 hover:border-lime hover:shadow-card transition-all duration-500 hover:-translate-y-2"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center flex-shrink-0">
                            {paper.type === 'plenary' ? (
                              <GraduationCap className="w-6 h-6 text-lime" />
                            ) : (
                              <Star className="w-6 h-6 text-lime" />
                            )}
                          </div>
                          <div>
                            <span className="text-xs text-lime font-semibold font-inter uppercase tracking-wide">
                              {paper.month} {paper.year}
                            </span>
                            <span className="ml-2 text-xs text-gold font-semibold font-inter uppercase">
                              {paper.type === 'plenary' ? 'Plenary' : paper.type === 'featured' ? 'Featured' : 'Invited'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-merriweather font-bold text-sage-dark leading-tight">
                        {paper.title}
                      </h3>
                      
                      <div className="pt-4 border-t border-sage-light space-y-2">
                        <p className="text-xs text-sage-medium font-inter">
                          <span className="font-semibold">Conference:</span> {paper.conference}
                        </p>
                        <p className="text-xs text-sage-medium font-inter">
                          <span className="font-semibold">Location:</span> {paper.location}
                        </p>
                        {paper.authors && (
                          <p className="text-xs text-sage-medium font-inter mt-1">
                            {paper.authors}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {invitedPapers.length > 4 && (
                <div className="text-center mt-12">
                  <Button
                    onClick={() => setShowAllInvited(!showAllInvited)}
                    variant="outline"
                    className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                  >
                    {showAllInvited ? (
                      <>
                        <ChevronUp className="w-5 h-5 mr-2" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-5 h-5 mr-2" />
                        See More ({invitedPapers.length - 4} more)
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ International Collaborations & Joint Papers Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image - Conference Presentation */}
        <div 
          className="absolute inset-0 z-0"
          style={{ 
            backgroundImage: `url('/images/conImage.png')`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-white/45 to-white/50 z-0" />
        
        {/* Content */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['collaborations-header'] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has('collaborations-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Globe2 className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  International Collaborations
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl mb-8">
                Collaborative research presentations that bridge cultures and advance global understanding of teacher education and curriculum studies.
              </p>
            </div>

            <div 
              ref={(el) => (sectionRefs.current['collaborations-timeline'] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has('collaborations-timeline') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="space-y-8">
                {collaborationPapers.map((paper, index) => (
                  <div
                    key={index}
                    className="grid md:grid-cols-2 gap-8 items-start bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-sage-light/50 hover:border-lime transition-all duration-300"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Left: Year & Conference */}
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-xl bg-lime/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-8 h-8 text-lime" />
                        </div>
                        <div className="w-0.5 h-full bg-lime/20 mt-2" style={{ minHeight: '60px' }} />
                      </div>
                      <div className="flex-1">
                        <div className="mb-2">
                          <span className="text-lg font-bold text-lime font-inter">
                            {paper.year}
                          </span>
                          <span className="text-sm text-sage-medium font-inter ml-2">
                            {paper.month}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-sage-dark font-inter mb-1">
                          {paper.conference}
                        </p>
                        <p className="text-xs text-sage-medium font-inter">
                          {paper.location}
                        </p>
                      </div>
                    </div>

                    {/* Right: Title & Collaborators */}
                    <div className="border-l-2 border-lime/20 pl-6">
                      <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-3 leading-tight">
                        {paper.title}
                      </h3>
                      {paper.collaborators && (
                        <div className="flex items-center gap-2 mt-3">
                          <Users className="w-4 h-4 text-lime" />
                          <p className="text-sm text-sage-medium font-inter">
                            <span className="font-semibold">Collaborators:</span> {paper.collaborators}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Closing Reflection Section */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-dark/95 to-sage-dark/90">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div 
              ref={(el) => (sectionRefs.current['closing'] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has('closing') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed font-inter">
                Through her extensive conference engagement, Dr. Craig continues to share and refine her research on narrative inquiry and curriculum making with global audiences — connecting educators, researchers, and policymakers around shared understandings of teaching and learning.
              </p>
              <Button 
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/research/collaborations">
                  Explore Collaborations →
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConferencePapers;
