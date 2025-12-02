import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Globe2,
  Share2,
  Users,
  MapPin,
  GraduationCap,
  BookOpen,
  Building,
  Coins,
  Camera,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const Collaborations = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [showAllProjects, setShowAllProjects] = useState(false);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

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
  }, [showAllProjects]);

  const scrollToNetworks = () => {
    document.getElementById("collaborative-networks")?.scrollIntoView({ behavior: "smooth" });
  };

  const collaborativeNetworks = [
    {
      title: "Collaborative for Innovation in Teacher Education (CITE)",
      role: "Founding Director",
      description:
        "Texas A&M’s interdisciplinary network linking scholars, policymakers, and teachers to reimagine teacher education through design-based research and community partnerships.",
      icon: <Share2 className="w-7 h-7 text-lime" />,
    },
    {
      title: "Narrative Inquiry Collaborative",
      role: "Co-founder",
      description:
        "A research collective established with Drs. D. Jean Clandinin and F. Michael Connelly to advance qualitative inquiry into teachers’ lived experiences and knowledge landscapes.",
      icon: <Users className="w-7 h-7 text-lime" />,
    },
    {
      title: "International Study Association on Teachers and Teaching (ISATT)",
      role: "President & Global Chair",
      description:
        "An international scholarly community connecting educators across 50+ countries to share practice-based, narrative, and curriculum research on teaching and teacher education.",
      icon: <Globe2 className="w-7 h-7 text-lime" />,
    },
  ];

  const crossNationalProjects = [
    {
      years: "2015–Present",
      title: "West–East Reciprocal Learning in Teacher Education",
      partners: "U.S.–China partnership with Xu, Liu, Zhang, & Connelly",
      description:
        "Explores cultural narratives, teacher identity, and shared professional learning across national contexts; recent findings published with Palgrave Macmillan (2024).",
      flag: "🇨🇳🇺🇸",
    },
    {
      years: "2012–2023",
      title: "Narrative Inquiry & Teacher Identity in Global Contexts",
      partners: "Collaborators in Canada, Singapore, and the United States",
      description:
        "Comparative narrative studies examining how teachers construct professional identities amidst reform, policy change, and cross-cultural exchange.",
      flag: "🇨🇦🇸🇬🇺🇸",
    },
    {
      years: "2010–2018",
      title: "Knowledge Communities and Teacher Reform (NSF)",
      partners: "Interdisciplinary team across U.S. universities",
      description:
        "National Science Foundation-funded initiative studying how community-based professional development reshapes curriculum making and teacher agency.",
      flag: "🇺🇸",
    },
    {
      years: "2007–2014",
      title: "Teacher as Curriculum Maker in International Contexts",
      partners: "Collaborators in Finland and the United Kingdom",
      description:
        "Cross-national inquiry tracing how narrative understandings of curriculum travel and adapt across diverse educational systems.",
      flag: "🇫🇮🇬🇧",
    },
  ];

  const editorialCollaborations = [
    {
      title: "Co-Editor-in-Chief, Teaching and Teacher Education (Elsevier)",
      description:
        "Leads a global editorial team curating research on teacher preparation, professional knowledge, and innovation across educational systems.",
    },
    {
      title: "Series Editor, Advances in Research on Teaching (Emerald Publishing)",
      description:
        "Oversees international volumes blending theory and practice to illuminate emergent directions in narrative inquiry and curriculum studies.",
    },
    {
      title: "Co-edited Volumes across Narrative Inquiry & Teacher Education",
      description:
        "Collaborates with Drs. J. Mena, R. G. Kane, D. C. Parker, and M. A. Flores to publish landmark collections on teacher identity, narrative methods, and educational reform.",
    },
  ];

  const institutionalCollaborations = [
    {
      name: "Texas A&M University",
      role: "Professor & Endowed Chair",
      description: "Leads cross-college initiatives advancing teacher knowledge, curriculum design, and community-engaged scholarship.",
    },
    {
      name: "University of Houston",
      role: "Former Professor & Program Coordinator",
      description: "Built collaborative networks between university faculty, school districts, and community partners to transform teacher education.",
    },
    {
      name: "University of Alberta",
      role: "Narrative Inquiry Collaborator",
      description: "Extended the teachers’ professional knowledge landscapes research program alongside Drs. Clandinin and Connelly.",
    },
    {
      name: "University of Calgary",
      role: "Early Research Collaborations",
      description: "Mentored emerging scholars and cultivated research apprenticeships focused on teacher stories as curriculum.",
    },
    {
      name: "Rice University",
      role: "Research Scientist",
      description: "Partnered on projects examining teacher knowledge, reflective practice, and curriculum innovation in urban contexts.",
    },
    {
      name: "International Partner Institutions",
      role: "Singapore, China, Finland, United Kingdom",
      description: "Sustained collaborations linking teacher educators, policymakers, and schools across continents.",
    },
  ];

  const fundedCollaborations = [
    {
      agency: "National Science Foundation (NSF)",
      focus: "Co-Principal Investigator on interdisciplinary teacher education initiatives advancing STEM and narrative inquiry.",
    },
    {
      agency: "Social Sciences and Humanities Research Council (SSHRC)",
      focus: "Collaborator on multinational projects exploring professional knowledge, teacher identity, and curriculum change.",
    },
    {
      agency: "Spencer Foundation",
      focus: "Supported investigations into teacher identity, reflective practice, and narrative inquiry methodologies.",
    },
  ];

  const galleryImages = [
    { src: "/images/colab1.png", caption: "Global symposium on narrative inquiry, Singapore" },
    { src: "/images/colab2.png", caption: "ISATT leadership gathering, Braga, Portugal" },
    { src: "/images/colab3.jpg", caption: "Cross-national research roundtable, Helsinki" },
    { src: "/images/colab4.png", caption: "Teacher education summit, Beijing" },
    { src: "/images/colab5.png", caption: "Collaborative workshop on curriculum making, London" },
    { src: "/images/colab6.png", caption: "Keynote dialogue on reciprocal learning, Toronto" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.95), rgba(18,32,46,0.92)), radial-gradient(circle at 15% 20%, rgba(201,168,75,0.15), transparent 55%), radial-gradient(circle at 80% 30%, rgba(201,168,75,0.12), transparent 45%), linear-gradient(120deg, rgba(201,168,75,0.08) 1px, transparent 1px), linear-gradient(300deg, rgba(201,168,75,0.08) 1px, transparent 1px)` ,
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 120px 120px, 140px 140px",
            backgroundBlendMode: "overlay, normal, normal, soft-light, soft-light",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/90 via-sage-dark/95 to-sage-dark" />
        <div className="absolute inset-0" style={{ backgroundImage: `url('/images/hero-bg.jpg')`, backgroundPosition: "center", backgroundSize: "cover", opacity: 0.15 }} />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto mb-10 shadow-soft">
              <Globe2 className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Collaborations
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Connecting Scholars and Stories Across Continents
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Cheryl J. Craig’s collaborations span continents, bridging narrative inquiry, curriculum theory, and teacher education through global partnerships, research networks, and co-edited scholarly initiatives.
            </p>
            <Button
              onClick={scrollToNetworks}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Global Networks <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Collaborative Research Networks */}
      <section id="collaborative-networks" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["networks-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("networks-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Share2 className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Collaborative Research Networks
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Signature networks that position Dr. Craig as a connector of narrative inquiry, curriculum theory, and teacher education communities worldwide.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {collaborativeNetworks.map((network, index) => (
                <div
                  key={network.title}
                  ref={(el) => (sectionRefs.current[`network-card-${index}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-3xl p-8 shadow-soft/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-lime ${
                    visibleSections.has(`network-card-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-lime/10 flex items-center justify-center">
                      {network.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-lime font-inter">
                        {network.role}
                      </p>
                      <h3 className="text-lg font-merriweather font-bold text-sage-dark leading-tight">
                        {network.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-sage-medium font-inter leading-relaxed">
                    {network.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Cross-National Research Projects */}
      <section className="py-24 bg-gradient-to-br from-sage-dark/90 via-dark-academic/85 to-dark-academic/95 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["projects-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("projects-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <MapPin className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white">
                  Cross-National Research Projects
                </h2>
              </div>
              <p className="text-lg text-white/85 font-inter max-w-3xl">
                Longstanding partnerships that span continents and generate comparative insights into teacher identity, curriculum, and professional learning.
              </p>
            </div>

            <div className="space-y-6">
              {(showAllProjects ? crossNationalProjects : crossNationalProjects.slice(0, 3)).map((project, index) => (
                <div
                  key={project.title}
                  ref={(el) => (sectionRefs.current[`project-${index}`] = el)}
                  className={`bg-white/12 backdrop-blur-xl border border-white/20 rounded-3xl p-8 transition-all duration-500 hover:border-lime/80 hover:shadow-card ${
                    visibleSections.has(`project-${index}`) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden>
                        {project.flag}
                      </span>
                      <span className="text-sm font-semibold uppercase tracking-wider text-lime/90 font-inter">
                        {project.years}
                      </span>
                    </div>
                    <p className="text-sm text-white/75 font-inter">
                      {project.partners}
                    </p>
                  </div>
                  <h3 className="text-xl font-merriweather font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/80 font-inter leading-relaxed">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>

            {crossNationalProjects.length > 3 && (
              <div className="text-center mt-12">
                <Button
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllProjects ? (
                    <>
                      <ChevronUp className="w-5 h-5 mr-2" /> Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-5 h-5 mr-2" /> See More ({crossNationalProjects.length - 3} more)
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4️⃣ Editorial & Scholarly Collaborations */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["editorial-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("editorial-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <BookOpen className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Editorial & Scholarly Collaborations
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Dr. Craig’s editorial leadership amplifies global scholarship in narrative inquiry, curriculum studies, and teacher education.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {editorialCollaborations.map((item, index) => (
                <div
                  key={item.title}
                  ref={(el) => (sectionRefs.current[`editorial-${index}`] = el)}
                  className={`bg-gradient-to-br from-white via-white/95 to-sage-light/40 border-2 border-sage-light rounded-3xl p-8 transition-all duration-500 hover:border-lime ${
                    visibleSections.has(`editorial-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-4 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-sage-medium font-inter leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Institutional Collaborations */}
      <section className="py-24 bg-sage-dark text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["institutions-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("institutions-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Building className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white">
                  Institutional Collaborations
                </h2>
              </div>
              <p className="text-lg text-white/85 font-inter max-w-3xl">
                Universities and research centers partnering with Dr. Craig to nurture teacher knowledge communities and cross-cultural inquiry.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {institutionalCollaborations.map((institution, index) => (
                <div
                  key={institution.name}
                  ref={(el) => (sectionRefs.current[`institution-${index}`] = el)}
                  className={`bg-white/5 backdrop-blur-sm border border-white/15 rounded-3xl p-6 transition-all duration-500 hover:border-lime/70 ${
                    visibleSections.has(`institution-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-merriweather font-bold text-white leading-tight">
                        {institution.name}
                      </h3>
                      <p className="text-sm text-lime font-semibold uppercase tracking-wide font-inter">
                        {institution.role}
                      </p>
                    </div>
                    <GraduationCap className="w-8 h-8 text-lime/80" />
                  </div>
                  <p className="text-sm text-white/80 font-inter leading-relaxed">
                    {institution.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ Funded Collaborations */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["funding-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("funding-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Coins className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Funded Research Collaborations
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Competitive grants and foundations supporting Dr. Craig’s collaborative scholarship on teacher learning and curriculum innovation.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {fundedCollaborations.map((grant, index) => (
                <div
                  key={grant.agency}
                  ref={(el) => (sectionRefs.current[`funding-${index}`] = el)}
                  className={`bg-white border-2 border-sage-light rounded-3xl p-6 transition-all duration-500 hover:border-lime hover:shadow-card ${
                    visibleSections.has(`funding-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-3 leading-snug">
                    {grant.agency}
                  </h3>
                  <p className="text-sm text-sage-medium font-inter leading-relaxed">
                    {grant.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7️⃣ Gallery of Global Collaborations */}
      <section className="py-24 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["gallery-header"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("gallery-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Camera className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Global Moments
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Highlights from international meetings, research residencies, and collaborative workshops across Dr. Craig’s global network.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <figure
                  key={image.src}
                  ref={(el) => (sectionRefs.current[`gallery-${index}`] = el)}
                  className={`relative group overflow-hidden rounded-3xl border-2 border-sage-light/60 shadow-soft transition-all duration-500 hover:shadow-xl ${
                    visibleSections.has(`gallery-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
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

      {/* 8️⃣ Closing Reflection */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-dark-academic/90 to-black relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(90deg, rgba(201,168,75,0.2) 1px, transparent 1px)", backgroundSize: "160px 100%", opacity: 0.1 }} />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl lg:text-3xl font-merriweather italic text-white mb-8 leading-relaxed">
              “Collaboration is the heartbeat of my work — through shared inquiry, dialogue, and mutual learning, we create spaces where teachers’ voices are heard and their stories honored.”
            </p>
            <p className="text-lg text-white/80 font-inter mb-12">— Dr. Cheryl J. Craig</p>
            <Button
              asChild
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              <Link to="/speaking/keynotes">Explore Speaking & Keynotes →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Collaborations;
