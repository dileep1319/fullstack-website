import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Mail,
  MapPin,
  Building,
  Phone,
  ExternalLink,
  Copy,
  Check,
  Clock,
  Calendar,
  Globe,
  CheckCircle2,
  FileText,
  GraduationCap,
  Users,
  MessageSquare,
  Link as LinkIcon,
  Award,
  BookOpen,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [copiedEmail, setCopiedEmail] = useState(false);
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("cheryljcraig@tamu.edu");
      setCopiedEmail(true);
      toast({
        title: "Email copied!",
        description: "cheryljcraig@tamu.edu has been copied to your clipboard.",
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the email manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        <div
          className="absolute inset-0 bg-cover opacity-60 transition-transform duration-1000"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: "center 40%",
            transform: "translateZ(0)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/70 via-sage-dark/85 to-sage-dark/90" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="w-24 h-24 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-8 shadow-soft">
              <Mail className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Contact
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter max-w-3xl mx-auto">
              Let's connect and collaborate to advance education worldwide
            </p>
            <p className="text-lg text-white/80 leading-relaxed font-inter max-w-3xl mx-auto">
              For research partnerships, invited talks, editorial requests, or academic consultations — Dr. Cheryl J. Craig welcomes professional communication from scholars, educators, and institutions around the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Contact Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["primary"] = el)}
              className={`text-center transition-all duration-700 ${
                visibleSections.has("primary")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <Mail className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Primary Contact
                </h2>
              </div>
              <div className="bg-gradient-to-r from-lime/10 via-lime/5 to-lime/10 border-2 border-lime/30 rounded-2xl p-8 mb-8 hover:border-lime transition-all duration-500">
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <Mail className="w-8 h-8 text-lime" />
                  <a
                    href="mailto:cheryljcraig@tamu.edu"
                    className="text-2xl lg:text-3xl font-merriweather font-bold text-sage-dark hover:text-lime transition-colors"
                  >
                    cheryljcraig@tamu.edu
                  </a>
                  <button
                    onClick={copyEmail}
                    className="p-3 rounded-xl hover:bg-lime/20 transition-colors group/btn"
                    aria-label="Copy email"
                  >
                    {copiedEmail ? (
                      <Check className="w-6 h-6 text-lime" />
                    ) : (
                      <Copy className="w-6 h-6 text-sage-medium group-hover/btn:text-lime" />
                    )}
                  </button>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold rounded-full px-8 py-6 text-lg"
              >
                <a href="mailto:cheryljcraig@tamu.edu">Send Email</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-12 bg-gradient-to-b from-sage-dark via-sage-dark/95 to-sage-light/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["contact-info"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("contact-info")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Left Column - Three Cards */}
                <div className="space-y-4">
                  {/* Institutional Affiliation */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-500">
                    <h3 className="text-xl font-merriweather font-bold text-white mb-4 flex items-center gap-2">
                      <Building className="w-6 h-6 text-lime" />
                      Institutional Affiliation
                    </h3>
                    <div className="space-y-3 text-white/90 font-inter">
                      <p className="text-lg font-semibold text-white">Texas A&M University</p>
                      <p className="font-medium">Professor & Endowed Chair</p>
                      <p>Department of Teaching, Learning & Culture (TLAC)</p>
                      <div className="pt-2 space-y-2">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold bg-transparent"
                        >
                          <a
                            href="https://tlac.tamu.edu/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Department Website <ExternalLink className="w-4 h-4 ml-2" />
                          </a>
                        </Button>
                        <div className="pt-2">
                          <p className="text-sm font-semibold mb-1 text-white">ORCID iD:</p>
                          <a
                            href="https://orcid.org/0000-0002-3190-9116"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base font-inter text-white/90 hover:text-lime transition-colors flex items-center gap-2"
                          >
                            0000-0002-3190-9116 <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mailing Address */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-500">
                    <h3 className="text-xl font-merriweather font-bold text-white mb-4 flex items-center gap-2">
                      <MapPin className="w-6 h-6 text-lime" />
                      Mailing Address
                    </h3>
                    <div className="text-white/90 font-inter leading-relaxed space-y-1 mb-4">
                      <p>College of Education & Human Development</p>
                      <p>Texas A&M University</p>
                      <p>4232 TAMU, Harrington Tower</p>
                      <p>College Station, TX 77843-4232</p>
                      <p>United States</p>
                    </div>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold bg-transparent"
                    >
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Harrington+Tower,+College+Station,+TX+77843"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View on Google Maps <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>

                  {/* Department Office Contact */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-500">
                    <h3 className="text-xl font-merriweather font-bold text-white mb-4 flex items-center gap-2">
                      <Phone className="w-6 h-6 text-lime" />
                      Department Office Contact
                    </h3>
                    <div className="space-y-3">
                      <p className="text-white/90 font-inter font-medium">
                        Teaching, Learning & Culture Department Office
                      </p>
                      <a
                        href="tel:+19798458384"
                        className="text-lg font-inter text-white/90 hover:text-lime transition-colors flex items-center gap-2"
                      >
                        <Phone className="w-5 h-5" />
                        +1 (979) 845-8384
                      </a>
                      <p className="text-sm text-white/70 font-inter italic">
                        For administrative scheduling and official coordination
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column - Portrait */}
                <div className="flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-md">
                    <img
                      src="/images/portrait1.png"
                      alt="Dr. Cheryl J. Craig"
                      className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Engagement Opportunities Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["engagement"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("engagement")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-lime" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Professional Engagement Opportunities
                </h2>
              </div>

              <div className="bg-gradient-to-br from-sage-light/30 to-white border-2 border-sage-light rounded-xl p-8 mb-8">
                <p className="text-lg text-sage-medium font-inter mb-6 leading-relaxed">
                  Dr. Craig offers academic collaboration across her areas of expertise:
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sage-dark font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0" />
                    <span>Narrative Inquiry</span>
                  </div>
                  <div className="flex items-center gap-2 text-sage-dark font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0" />
                    <span>Teacher Education</span>
                  </div>
                  <div className="flex items-center gap-2 text-sage-dark font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0" />
                    <span>Curriculum Studies</span>
                  </div>
                  <div className="flex items-center gap-2 text-sage-dark font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0" />
                    <span>Knowledge Communities & Identity</span>
                  </div>
                  <div className="flex items-center gap-2 text-sage-dark font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0" />
                    <span>International Education Initiatives</span>
                  </div>
                </div>
                <div className="border-t-2 border-sage-light pt-6">
                  <p className="text-lg font-merriweather font-semibold text-sage-dark mb-4">
                    You may reach out for:
                  </p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>Research collaborations</span>
                    </div>
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>Invited keynote lectures</span>
                    </div>
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>Conference speaking engagements</span>
                    </div>
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>Editorial consultation (journals, book proposals)</span>
                    </div>
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>External examining (doctoral evaluation)</span>
                    </div>
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>Visiting scholar mentorship</span>
                    </div>
                    <div className="flex items-start gap-2 text-sage-medium font-inter">
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span>Institutional education partnerships</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Availability & Response Section */}
      <section className="py-12 bg-gradient-to-b from-sage-dark via-sage-dark/95 to-sage-light/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["availability"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("availability")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-lime" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white">
                  Availability & Response
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-500">
                  <Clock className="w-8 h-8 text-lime mb-4" />
                  <h3 className="text-lg font-merriweather font-bold text-white mb-2">
                    Response Time
                  </h3>
                  <p className="text-white/90 font-inter">
                    Within 24–48 hours
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-500">
                  <Calendar className="w-8 h-8 text-lime mb-4" />
                  <h3 className="text-lg font-merriweather font-bold text-white mb-2">
                    Meetings
                  </h3>
                  <p className="text-white/90 font-inter">
                    By appointment (Mon–Fri)
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-500">
                  <Globe className="w-8 h-8 text-lime mb-4" />
                  <h3 className="text-lg font-merriweather font-bold text-white mb-2">
                    Time Zone
                  </h3>
                  <p className="text-white/90 font-inter">
                    Central Standard Time (CST), USA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Network & Visibility Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["network"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("network")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-lime" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Global Network & Visibility
                </h2>
              </div>

              <p className="text-lg text-sage-medium font-inter mb-6">
                Academic profiles:
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <a
                  href="https://scholar.tamu.edu/profiles/cheryl-craig"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-sage-light rounded-xl p-6 hover:border-gold transition-all duration-500 hover:shadow-elegant group flex flex-col items-center text-center"
                >
                  <GraduationCap className="w-10 h-10 text-lime mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2">
                    Scholar@TAMU Profile
                  </h3>
                  <p className="text-sm text-sage-medium font-inter flex items-center gap-1">
                    Visit profile <ExternalLink className="w-3 h-3" />
                  </p>
                </a>

                <a
                  href="https://scholar.google.com/citations?user=YOUR_ID"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-sage-light rounded-xl p-6 hover:border-gold transition-all duration-500 hover:shadow-elegant group flex flex-col items-center text-center"
                >
                  <BookOpen className="w-10 h-10 text-lime mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2">
                    Google Scholar
                  </h3>
                  <p className="text-sm text-sage-medium font-inter flex items-center gap-1">
                    Visit profile <ExternalLink className="w-3 h-3" />
                  </p>
                </a>

                <a
                  href="https://orcid.org/0000-0002-3190-9116"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-sage-light rounded-xl p-6 hover:border-gold transition-all duration-500 hover:shadow-elegant group flex flex-col items-center text-center"
                >
                  <LinkIcon className="w-10 h-10 text-lime mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2">
                    ORCID iD
                  </h3>
                  <p className="text-sm text-sage-medium font-inter">
                    0000-0002-3190-9116
                  </p>
                </a>

                <a
                  href="https://www.researchgate.net/profile/Cheryl-Craig"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-sage-light rounded-xl p-6 hover:border-gold transition-all duration-500 hover:shadow-elegant group flex flex-col items-center text-center"
                >
                  <FileText className="w-10 h-10 text-lime mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2">
                    ResearchGate
                  </h3>
                  <p className="text-sm text-sage-medium font-inter flex items-center gap-1">
                    Visit profile <ExternalLink className="w-3 h-3" />
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement Section */}
      <section className="py-12 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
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
              <p className="text-xl lg:text-2xl text-white/90 leading-relaxed font-inter italic">
                Dr. Craig is committed to fostering meaningful professional relationships that elevate teaching, learning, and teacher education research across the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
