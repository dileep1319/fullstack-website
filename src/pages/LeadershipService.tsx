import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  Award,
  Globe2,
  BookOpen,
  Star,
  Building,
  Briefcase,
  FileText,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";

const LeadershipService = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [expandedInstitutional, setExpandedInstitutional] = useState<Set<string>>(new Set());
  const [serviceRecordsDisplay, setServiceRecordsDisplay] = useState<"5" | "20" | "all">("5");
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const toggleInstitutional = (key: string) => {
    setExpandedInstitutional((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const serviceRecords = [
    "2025 — Chair, Department Promotion & Tenure Committee",
    "2025 — Chair, Teaching and Teacher Education Program Area",
    "2025 — Co-Chair, Department Search Committee (Search 1)",
    "2025 — Co-Chair, Department Search Committee (Search 2)",
    "2025 — Member, Graduate Studies Committee",
    "2025 — Member, Executive Committee",
    "2024 — Member, Graduate Studies Committee",
    "2024 — Member, Executive Committee",
    "2024 — Member, EAHR P&T Committee",
    "2024 — Chair, Department Promotion & Tenure Committee",
    "2024 — SEHD Endowed Chair Committee",
    "2024 — Search Committee 1, Chair",
    "2024 — Search Committee 2, Chair",
    "2024 — Center Board Member, Child Center, University of Minho, Portugal",
    "2023 — Co-Chair, Search Committee for Clinical Professor for Teaching & Teacher Education",
    "2023 — SEHD Endowed Chair Committee",
    "2023 — Member, Graduate Studies Committee",
    "2023 — Member, Executive Committee",
    "2023 — Chair, Gloria Ladson-Billings Activity Coordination Committee",
    "2023 — Chair, Faculty Advisory Council",
    "2023 — Founding Director, Collaborative for Innovation in Teacher Education",
    "2023 — IRB Board, Alternate Member",
    "2022 — Chair, Search Committee for Tenure-Track Professor for Technology & Teacher Education",
    "2022 — Chair, Faculty Advisory Council",
    "2022 — Member, Graduate Studies Committee",
    "2022 — Member, Executive Committee",
    "2022 — Member, Undergraduate Committee",
    "2022 — Chair, Gloria Ladson-Billings Activity Coordination Committee",
    "2022 — Founding Director, CITE",
    "2022 — IRB Board, Alternate Member",
    "2021 — Member, Search Committee for Clinical Professor for Technology & Teacher Education",
    "2021 — IRB Board, Alternate Member",
    "2020 — Director, Institute for Teacher Education Proposal",
    "2020 — Co-Author, Institute for Teacher Education Digital Story",
    "2020 — Member, Technology & Teacher Education Search Committee",
    "2020 — Chair, Gloria Ladson-Billings Activity Coordination Committee",
    "2020 — Member, Faculty Advisory Committee",
    "2020 — Member, Undergraduate Committee",
    "2020 — Member, Graduate Faculty Committee",
    "2019 — Member, TLAC Executive Committee",
    "2019 — Member, Faculty Advisory Committee",
    "2018 — Member, Dean's Vision Committee",
    "2018 — Member, Curriculum Audit Committee",
    "2018 — Member, Graduate Studies Committee",
    "2018 — Non-voting Member, Undergraduate Studies Committee",
    "2018 — Chair, Department Search Committee",
    "2018 — Member, Council for Education Preparation Programs",
    "2018 — Evaluator, University X Grant Program",
    "2018 — Official Mentor for 4 Faculty Members",
    "2018 — TLAC Representative, Spring ISD Urban Teacher Ed. Project",
    "2018 — TLAC Representative, Bryan ISD Designer Teacher Ed. Program",
    "2018 — CEHD Representative, T3 Grant Partnership",
    "2017– — Member, Texas A&M University Council of Teacher Education",
    "2017 — Member, Graduate Studies Committee",
    "2017 — New Faculty Mentor (2nd Candidate)",
    "2016 — New Faculty Mentor (1st Candidate)",
    "2016 — Organized multiple keynote speakers for the Center for Education",
    "2016 — Assigned Mentor of Junior Faculty Member",
    "2014–2016 — Senator (Undergraduate Studies), Faculty Senate, University of Houston (elected)",
    "2013–2014 — Chair, College Promotion & Tenure Committee, UH (elected)",
    "2012–2013 — Chair, Department Promotion & Tenure Committee, UH (elected)",
    "2011 — Senator, Faculty Senate, UH (elected)",
    "2011 — Member, Department Promotion & Tenure Committee, UH",
    "2011 — Committee for Protection of Human Subjects, Substitute Member",
    "2010 — Member, College Promotion & Tenure Committee, UH",
    "2010 — Appointed Member, Committee for Protection of Human Subjects",
    "2009 — Member, College Promotion & Tenure Committee, UH",
    "2009 — Appointed Member, Committee for Protection of Human Subjects",
    "2008– — Cluster Coordinator, Teaching, Learning & Curriculum Research Cluster",
    "2008 — Member, Promotion & Tenure Committee, Department of Curriculum & Instruction",
    "2008– — Core Faculty, Executive Ed.D. Program (Carnegie Project)",
    "2008– — Core Faculty, New Ph.D. Program",
    "2008– — Member/Interim Chair, Faculty Search Committee",
    "2007 — Senator, Faculty Senate, UH (elected)",
    "2006–2007 — Chair, Promotion & Tenure Committee, Curriculum & Instruction",
    "2006–2007 — Member, Promotion & Tenure Committee, College of Education",
    "2006–2007 — Member, Research Committees (CUIN & COE)",
    "2006–2007 — NCATE Review Leadership",
    "2005 — Principal Investigator, Research on Teacher Education Program",
    "2005– — Program Redesign Member, Secondary Teacher Education Program",
    "2005–2006 — Member, Promotion & Tenure Committee, CUIN",
    "2004–2005 — Member, Graduate Studies Committee, CUIN",
    "2004–2005 — Member, Promotion & Tenure Committee, CUIN",
    "2004–2005 — Member, Qualitative Research Task Force",
    "2003 — EC–4 Teacher Education Program Redesign Task Force Member",
    "2003–2012 — Coordinator, Baylor School of Medicine/UH Master of Teaching Degree Program",
    "2002–2016 — Program Area Coordinator, Teacher Education",
    "2002– — Faculty Academy Initiator & Director, Houston A+ Challenge/UH",
    "2002–2003 — Member & Chair, CUIN Graduate Studies",
    "2002–2003 — Member, College Graduate Studies Committee",
    "2002–2003 — Member, Promotion & Tenure Committee",
    "2001–2003 — Graduate Studies Committee, COE & CUIN",
    "2000 — NCATE Review — Graduate Studies & School Collaboration Lead",
    "2000–2001 — Member, Student Awards Committee",
    "2000–2001 — University Representative — Houston Annenberg",
    "2000– — Coordinator, Teaching & Teacher Education Program Area",
    "2000– — Head, Elementary Education",
    "2000– — Coordinator, M.Ed. in Elementary Education Program",
    "1997 — University Representative, Houston Annenberg Challenge Program",
  ];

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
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
              <Briefcase className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Leadership & Service
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter max-w-3xl mx-auto">
              Strengthening institutions, uplifting the profession, and shaping the future of education.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed font-inter max-w-3xl mx-auto">
              For more than four decades, Dr. Cheryl J. Craig has contributed to the academic community through executive leadership, committee governance, professional mentorship, editorial expertise, and national/international service.
            </p>
          </div>
        </div>
      </section>

      {/* Institutional Leadership - Texas A&M */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["institutional"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("institutional")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Institutional Leadership
                </h2>
              </div>

              {/* Texas A&M University - Accordion */}
              <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden mb-4">
                <button
                  onClick={() => toggleInstitutional("tamu")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sage-light/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Star className="w-6 h-6 text-lime flex-shrink-0" />
                    <div className="text-left">
                      <h3 className="text-xl lg:text-2xl font-merriweather font-bold text-sage-dark">
                        Texas A&M University — Department of Teaching, Learning & Culture
                      </h3>
                      <p className="text-sm text-sage-medium font-inter italic">(2017–Present)</p>
                    </div>
                  </div>
                  {expandedInstitutional.has("tamu") ? (
                    <ChevronUp className="w-5 h-5 text-sage-medium" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-medium" />
                  )}
                </button>
                {expandedInstitutional.has("tamu") && (
                  <div className="px-6 py-6 border-t border-sage-light bg-gradient-to-br from-sage-light/30 to-white">
                    <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Promotion, Tenure, and Governance Leadership</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Chair, Department Promotion & Tenure Committee (2024–2025)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Member, Executive Committee (2023–2025)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Member, Graduate Studies Committee (2022–2025)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Member, Undergraduate Committee (2022 & 2020)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Program & Center Leadership</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Founding Director, Collaborative for Innovation in Teacher Education (CITE) (2022–Present)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Director, Institute for Teacher Education Proposal (2020)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Co-Author, Institute for Teacher Education Digital Story (2020)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Search Committee Leadership</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Chair / Co-Chair — Multiple Search Committees</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter pl-7">
                        <span className="text-sage-medium font-inter">Technology & Teacher Education, Clinical Professors (2021–2025)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Representative & Advisory Roles</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Texas A&M Council of Teacher Education — Member (2017–Present)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>IRB Board — Alternate Member (2021–2023)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Community + College Initiatives</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Chair, Gloria Ladson-Billings Activity Coordination Committee (2020–2023)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>SEHD Endowed Chair Committee (2023–2024)</span>
                      </li>
                    </ul>
                  </div>
                </div>
                  </div>
                )}
              </div>

              {/* University of Houston - Accordion */}
              <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden mb-4">
                <button
                  onClick={() => toggleInstitutional("uh")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sage-light/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Star className="w-6 h-6 text-lime flex-shrink-0" />
                    <div className="text-left">
                      <h3 className="text-xl lg:text-2xl font-merriweather font-bold text-sage-dark">
                        University of Houston — College of Education
                      </h3>
                      <p className="text-sm text-sage-medium font-inter italic">(2000–2016)</p>
                    </div>
                  </div>
                  {expandedInstitutional.has("uh") ? (
                    <ChevronUp className="w-5 h-5 text-sage-medium" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-medium" />
                  )}
                </button>
                {expandedInstitutional.has("uh") && (
                  <div className="px-6 py-6 border-t border-sage-light bg-gradient-to-br from-sage-light/30 to-white">
                  <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Academic Leadership</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Head — Elementary Education Program (2000–)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Coordinator — Teaching & Teacher Education Program Area (2000–2016)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Coordinator — M.Ed. in Elementary Education Program</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Promotion & Tenure Leadership</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Chair/Member — College & Department P&T Committees (2004–2007, 2008–2014)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Institutional Governance</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Senator, Faculty Senate (2007, 2011–2016)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Committee for Protection of Human Subjects — Appointed Member (2009–2011)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Program Redesign & Accreditation</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>NCATE Reviews — 2000–2007</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter pl-7">
                        <span className="text-sage-medium font-inter">Graduate studies, Community outreach, Urban teacher education, School partnerships</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-merriweather font-bold text-sage-dark mb-4">Faculty Mentorship + Initiatives</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Official Mentor for junior faculty (multiple appointments — 2016–2018)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Principal Investigator, Teacher Education Program Reform (2005)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>Evaluator — University Grant Program (2018)</span>
                      </li>
                    </ul>
                  </div>
                </div>
                  </div>
                )}
              </div>

              {/* Early Career - Accordion */}
              <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleInstitutional("early")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sage-light/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Star className="w-6 h-6 text-lime flex-shrink-0" />
                    <div className="text-left">
                      <h3 className="text-xl lg:text-2xl font-merriweather font-bold text-sage-dark">
                        Early Career University Leadership
                      </h3>
                      <p className="text-sm text-sage-medium font-inter italic">(1997–1999)</p>
                    </div>
                  </div>
                  {expandedInstitutional.has("early") ? (
                    <ChevronUp className="w-5 h-5 text-sage-medium" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-medium" />
                  )}
                </button>
                {expandedInstitutional.has("early") && (
                  <div className="px-6 py-6 border-t border-sage-light bg-gradient-to-br from-sage-light/30 to-white">
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start gap-2 text-sage-medium font-inter">
                        <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                        <span>University Representative — Houston Annenberg Challenge Program Committee</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Leadership */}
      <section className="py-16 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["professional"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("professional")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Globe2 className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Professional Leadership & Discipline-Level Service
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-8">
                <p className="text-lg text-sage-medium font-inter mb-4">
                  Leadership service roles in AERA (multiple divisions)
                </p>
                <p className="text-lg text-sage-medium font-inter mb-4">
                  Governance & scholarly community leadership in:
                </p>
                <ul className="space-y-2 ml-4 mb-4">
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>ISATT — International Study Association on Teachers & Teaching</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Narrative inquiry & curriculum theory networks</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>NSTP and additional international associations</span>
                  </li>
                </ul>
                <p className="text-sm text-sage-medium font-inter italic">
                  (Leadership role details intentionally not duplicated from Awards page)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Leadership */}
      <section className="py-16 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["editorial"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("editorial")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white">
                  Editorial Leadership
                </h2>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-8">
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-white/90 font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Co-Editor — Teaching and Teacher Education (flagship journal)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white/90 font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Editorial Board Member — Multiple international journals</span>
                  </li>
                  <li className="flex items-start gap-2 text-white/90 font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Senior reviewer for leading journals in Curriculum Studies & Teacher Education</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Reviewing Service */}
      <section className="py-16 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["reviewing"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("reviewing")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Journal Reviewing Service
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-8">
                <p className="text-lg text-sage-medium font-inter mb-4">Regular reviewer for:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Curriculum and pedagogy journals</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Narrative Inquiry periodicals</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Teacher education research journals worldwide</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Leadership */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["conference"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("conference")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-yellow-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Conference Leadership
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-8">
                <p className="text-lg text-sage-medium font-inter mb-4">
                  Proposal reviewer, committee leadership & program contributions for over 20 years across:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>AERA</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>ISATT</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>S-STEP</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Narrative Inquiry & Qualitative Research Conferences</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>International teacher education research conferences</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* External Doctoral Examiner */}
      <section className="py-16 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["examiner"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("examiner")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-red-400" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white">
                  External Doctoral Examiner & Evaluation
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">University of Helsinki (2025)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">University of Saskatchewan (2023, 2018)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">University of Haifa (2020, 2018)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">University of Seville (2018)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">Monash University (2017)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">East China Normal University (2017)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">University of Alberta (2004, 2009)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">University of Windsor (2017)</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 hover:border-lime transition-all duration-500">
                  <p className="text-white font-inter font-medium">…plus additional global institutions as listed in CV</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Review & Accreditation */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["accreditation"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("accreditation")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-indigo-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Program Review, Accreditation & Policy Engagement
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-8">
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>NCATE Reviews — Multiple roles (2000–2007)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>District partnership development & community engagement initiatives</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>International advisory and board participation</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter pl-7">
                    <span className="text-sage-medium font-inter italic">(e.g., Child Center, University of Minho, Portugal — 2024)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Community Service */}
      <section className="py-16 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["community"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("community")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-teal-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Professional Community Service
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-8">
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Organized major keynote speaker initiatives</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Represented universities in high-impact education stakeholder events</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Participated in academic-public partnerships advancing teacher education</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service to the Department, College & University */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["service-department"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("service-department")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Service to the Department, College & University
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-6 mb-6">
                <div className="space-y-3">
                  {(serviceRecordsDisplay === "5"
                    ? serviceRecords.slice(0, 5)
                    : serviceRecordsDisplay === "20"
                    ? serviceRecords.slice(0, 20)
                    : serviceRecords
                  ).map((record, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 py-2 hover:bg-lime/5 px-3 rounded"
                    >
                      <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-inter text-sage-dark">{record}</span>
                    </div>
                  ))}
                </div>
              </div>

              {serviceRecords.length > 5 && (
                <div className="text-center">
                  <Button
                    onClick={() => {
                      if (serviceRecordsDisplay === "5") {
                        setServiceRecordsDisplay("20");
                      } else if (serviceRecordsDisplay === "20") {
                        setServiceRecordsDisplay("all");
                      } else {
                        setServiceRecordsDisplay("5");
                      }
                    }}
                    variant="outline"
                    className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                  >
                    {serviceRecordsDisplay === "5"
                      ? `See More (${serviceRecords.length - 5} more)`
                      : serviceRecordsDisplay === "20"
                      ? `See More (${serviceRecords.length - 20} more)`
                      : "See Less"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Memberships & Affiliations */}
      <section className="py-16 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["memberships"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("memberships")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Professional Memberships & Affiliations
                </h2>
              </div>

              <div className="bg-white border-2 border-sage-light rounded-xl p-8">
                <ul className="space-y-3 ml-4">
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>American Educational Research Association (AERA)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>International Study Association on Teachers & Teaching (ISATT)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Self-Study of Teacher Education Practices (S-STEP)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>American Association of Colleges for Teacher Education (AACTE)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Narrative Inquiry in Education Associations / Communities</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>National & International Curriculum Studies Associations</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Teacher Education Research Organizations (multiple national bodies)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sage-medium font-inter">
                    <CheckCircle2 className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
                    <span>Review and governance roles across scholarly societies</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-16 bg-gradient-to-br from-sage-dark via-sage-dark/95 to-dark-academic/90">
        <div className="container mx-auto px-6 lg:px-12">
          <div
            ref={(el) => (sectionRefs.current["closing"] = el)}
            className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              visibleSections.has("closing")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xl lg:text-2xl text-white/90 mb-10 leading-relaxed font-inter">
              Dr. Craig continues to contribute through leadership and service that strengthens institutions, advances the profession, and shapes the future of education worldwide.
            </p>
            <Button
              asChild
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              <Link to="/contact">
                Get in Touch <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LeadershipService;

