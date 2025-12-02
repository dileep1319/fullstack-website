import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Search,
  Users,
  Award,
  Globe2,
  ChevronDown,
  ChevronUp,
  Star,
  Briefcase,
  BookOpen,
  ArrowRight,
} from "lucide-react";

type FilterType =
  | "All"
  | "PhD Advisor"
  | "PhD Committee"
  | "Master's Advisor"
  | "External Examiner"
  | "Post-Doctoral Advisor"
  | "Graduate Assessments";

type Student = {
  name: string;
  role?: string;
  years: string;
  currentPosition?: string;
  country?: string;
};

type ExternalExamination = {
  name: string;
  role: string;
  university: string;
  country: string;
  year: string;
  flag?: string;
};

type HighlightCard = {
  title: string;
  description: string;
  icon: typeof GraduationCap;
};

const StudentSupervision = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [expandedAccordions, setExpandedAccordions] = useState<Set<string>>(new Set());
  const [currentHighlight, setCurrentHighlight] = useState(0);
  const [showAllExternalExaminers, setShowAllExternalExaminers] = useState(false);
  const [showAllMastersStudents, setShowAllMastersStudents] = useState(false);
  const [showAllPhdInProgress, setShowAllPhdInProgress] = useState(false);
  const [showAllPhdCompleted, setShowAllPhdCompleted] = useState(false);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const highlightCards: HighlightCard[] = [
    {
      title: "40+ Advisees in Faculty & Leadership",
      description: "Former students now holding faculty or leadership appointments worldwide",
      icon: Star,
    },
    {
      title: "Global Mentorship Reach",
      description: "Extensive mentorship across North America, Europe & Asia",
      icon: Globe2,
    },
    {
      title: "AERA Honors for Mentoring",
      description: "Multiple AERA Honors for mentoring excellence",
      icon: Award,
    },
  ];

  // Rotate highlights every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHighlight((prev) => (prev + 1) % highlightCards.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [highlightCards.length]);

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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleFilterClick = (filter: FilterType) => {
    setActiveFilter(filter);
    if (filter === "All") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const sectionMap: Record<FilterType, string> = {
        All: "",
        "PhD Advisor": "phd-advisor",
        "PhD Committee": "phd-committee",
        "Master's Advisor": "masters-advisor",
        "External Examiner": "external-examiner",
        "Post-Doctoral Advisor": "post-doc",
        "Graduate Assessments": "graduate-assessments",
      };
      scrollToSection(sectionMap[filter]);
    }
  };

  const toggleAccordion = (key: string) => {
    setExpandedAccordions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  // PhD Advisor — In Progress (ongoing, ending with "-")
  const phdInProgress: Student[] = [
    { name: "Ali Hamed Barghi", role: "Doctoral", years: "2024–" },
    { name: "Hamza Benzima", role: "Doctoral", years: "2024–" },
    { name: "Kathy Ogden", role: "Doctoral", years: "2023–" },
    { name: "Noah Merksamer", role: "Doctoral", years: "2023–" },
    { name: "Maro Graham", role: "Doctoral", years: "2021–", currentPosition: "Author" },
    { name: "Kaelyn Park", role: "Doctoral", years: "2020–", currentPosition: "Biology Teacher" },
    { name: "Shayla Joiner-Ford", role: "Doctoral", years: "2012–", currentPosition: "Real Estate (I changed universities)" },
  ];

  // PhD Advisor — Completed (completed year ranges)
  const phdCompleted: Student[] = [
    { name: "Chelsea Cole", years: "2021–2024", currentPosition: "Assistant Professor" },
    { name: "Cristina Worley", years: "2021–2023", currentPosition: "Assistant Professor" },
    { name: "Nazneen Askari", years: "2021–2025", currentPosition: "ECE Leader" },
    { name: "HyeSeung Lee", years: "2019–2025", currentPosition: "Assistant Professor" },
    { name: "Salma Ali", years: "2019–2023", currentPosition: "School District Leader" },
    { name: "Ambyr Rios", years: "2018–2022", currentPosition: "Assistant Professor" },
    { name: "Amin Davoodi", years: "2018–2021", currentPosition: "Associate Professor" },
    { name: "Shakiba Razmeh", years: "2018–2021", currentPosition: "Associate Professor" },
    { name: "Erin Singer", years: "2018–2019", currentPosition: "School District Leader" },
    { name: "Matthew Etchells", years: "2018–2019", currentPosition: "School District Leader" },
    { name: "Michele Norton", years: "2017–2020", currentPosition: "Consultant" },
    { name: "Eunhee Park", years: "2017–2021", currentPosition: "Consultant" },
    { name: "Lobat Asadi", years: "2016–2021", currentPosition: "Hollywood Actress" },
    { name: "Kevin Jones", years: "2016–2020", currentPosition: "Assistant Professor" },
    { name: "Diana Wandix-White", years: "2016–2019", currentPosition: "Associate Professor" },
    { name: "Vicki Mokuria", years: "2016–2019", currentPosition: "Visiting Professor" },
    { name: "Samantha Meister", years: "2016–2018", currentPosition: "Associate Professor" },
    { name: "Tenesha Gale", years: "2015–2020", currentPosition: "Principal" },
    { name: "Chestin Curl", years: "2013–2016", currentPosition: "School District Leader" },
    { name: "Mona Islam", years: "2013–2016", currentPosition: "School District Leader" },
    { name: "Terrell Thomas", years: "2013–2015", currentPosition: "School District Leader" },
    { name: "Gang Zhu", years: "2013–2018", currentPosition: "Associate Professor" },
    { name: "Bobby Abrol", years: "2013–2016", currentPosition: "Officer for a Philanthropy" },
    { name: "Tzu-Ying Ho", years: "2012–2016", currentPosition: "Assistant Professor" },
    { name: "Ashleigh Keppeler", years: "2012–2015", currentPosition: "Visiting Professor" },
    { name: "Cheryl Pearson", years: "2009–2015", currentPosition: "Unknown" },
    { name: "Deborah Butler", years: "2009–2015", currentPosition: "Professor" },
    { name: "Donna Reid", years: "2010–2013", currentPosition: "Teacher; Private School" },
    { name: "Liping Wei", years: "2009–2012", currentPosition: "Professor" },
    { name: "Tracy Scholz", years: "2009–2012", currentPosition: "Director, School District" },
    { name: "Anne Monahan", years: "2002–2012", currentPosition: "Anesthetist (transferred to Craig, 2007)" },
    { name: "Jennie Chung", years: "2009–2013", currentPosition: "ESL Education" },
    { name: "Ronnie Renfro", years: "2002–2012", currentPosition: "Leader, School ISD" },
    { name: "Lisa V. Johnson", years: "2001–2012", currentPosition: "deceased" },
    { name: "Nichole Hertel", years: "2007–2012", currentPosition: "School District Leader" },
    { name: "Maureen Wilder", years: "2007–2012", currentPosition: "School District Leader" },
    { name: "Trinidad Hernandez", years: "2005–2013", currentPosition: "PD; Sri Lanka" },
    { name: "Paul Doyno", years: "2005–2012", currentPosition: "School District Leader" },
    { name: "Tim Martindell", years: "2005–2012", currentPosition: "Teacher; Consultant" },
    { name: "Jane Afiesimama", years: "2004–2012", currentPosition: "Teacher; Pastor" },
    { name: "Michaelann Kelley", years: "2004–2012", currentPosition: "Department Chair" },
    { name: "Sarwat Jafry", years: "2009–2011", currentPosition: "STEM Leader" },
    { name: "Ann Stiles", years: "2009–2011", currentPosition: "Philanthropy" },
    { name: "Paige Evans", years: "2009–2011", currentPosition: "Professor" },
    { name: "Perri Segura", years: "2009–2011", currentPosition: "Professor; retired" },
    { name: "Ann Waltz", years: "2007–2011", currentPosition: "Associate Professor; deceased" },
    { name: "Bruce Mauldin", years: "2007–2011", currentPosition: "Art Curator; retired" },
    { name: "Julie Cote", years: "2007–2010", currentPosition: "Professor" },
    { name: "Michael Baldwin", years: "2005–2010", currentPosition: "Teacher in China" },
    { name: "Tinou Tran", years: "2004–2010", currentPosition: "Director, School District" },
    { name: "Mary Aamodt", years: "2007–2010", currentPosition: "Principal, Private School" },
    { name: "Maria Agular-Crandall", years: "2003–2009", currentPosition: "Professor" },
    { name: "Eva-Marie Bisaillon", years: "2003–2009", currentPosition: "Professor" },
    { name: "Xiao Han", years: "2005–2009", currentPosition: "Consultant" },
    { name: "Sun Hong Hwang", years: "2005–2009", currentPosition: "Medical Technology" },
    { name: "Darlene Trevino-Diaz", years: "2003–2009", currentPosition: "Librarian" },
    { name: "Carol Ortega", years: "2003–2009", currentPosition: "Adjunct Faculty" },
    { name: "Kelli Cohen", years: "2004–2008", currentPosition: "Radiologist" },
    { name: "Estela Filizola", years: "2005–2008", currentPosition: "Math Chair & Teacher" },
    { name: "Paul Gray", years: "2004–2008", currentPosition: "Math Consultant" },
    { name: "Christy Ortiz", years: "2004–2008", currentPosition: "Adjunct Art Faculty" },
    { name: "Maria Suarez", years: "2006–2008", currentPosition: "School District Leader" },
    { name: "Brian Warren", years: "2004–2008", currentPosition: "Art Professor" },
    { name: "Julia Weeks", years: "2005–2008", currentPosition: "Art Educator; retired" },
    { name: "Stoerm Anderson", years: "2002–2007", currentPosition: "Associate Professor" },
    { name: "Fidela Lanoux", years: "2004–2007", currentPosition: "STEM Education Leader" },
    { name: "Sylvia Leal", years: "2004–2007", currentPosition: "Teacher" },
    { name: "Dolly Liburd", years: "2004–2007", currentPosition: "Teacher; Adjunct Professor" },
    { name: "Holly Weimar", years: "2003–2007", currentPosition: "University Librarian" },
    { name: "Hector Rodriguez", years: "2002–2007", currentPosition: "Professor" },
    { name: "Hector Aldape", years: "2004–2006", currentPosition: "Leader, Philanthropy" },
    { name: "Blake Bickham", years: "2003–2006", currentPosition: "Department Chair" },
    { name: "Linda Buza", years: "2004–2006", currentPosition: "Adjunct Professor" },
    { name: "Meng-Fen Lin", years: "2004–2006", currentPosition: "Professor; deceased" },
    { name: "Carrie Markello", years: "2004–2006", currentPosition: "Art Professor; retired" },
    { name: "Heidi Mullins", years: "2004–2006", currentPosition: "Art Professor; Chair" },
    { name: "Moon Park", years: "2004–2006", currentPosition: "Curriculum Professor" },
    { name: "Elias Rodriguez", years: "2004–2006", currentPosition: "Curriculum Teacher" },
    { name: "Cazilda Steele", years: "2000–2006", currentPosition: "School District Leader" },
    { name: "Dixie Keyes", years: "2003–2006", currentPosition: "Literacy Professor" },
    { name: "Mark Seaman", years: "2003–2006", currentPosition: "Professor; retired" },
    { name: "Summer Cooksey", years: "2004–2005", currentPosition: "Consultant" },
    { name: "Leticia DeLeon", years: "2004–2005", currentPosition: "Professor" },
    { name: "Hee Young Kim", years: "2004–2005", currentPosition: "Professor" },
    { name: "Jackie Sack", years: "2004–2005", currentPosition: "STEM Professor; retired" },
    { name: "Laura Villareal", years: "2004–2005", currentPosition: "Professor" },
    { name: "Carolyn Groman-Burks", years: "2003–2005", currentPosition: "deceased" },
    { name: "Wenshin Chen", years: "2003–2005", currentPosition: "Professor in Taiwan" },
    { name: "Vivian Fridley-Graham", years: "2003–2005", currentPosition: "School Leader" },
    { name: "Janis Jordan", years: "2003–2005", currentPosition: "Deputy Superintendent" },
    { name: "Nancy Leveille", years: "2003–2005", currentPosition: "Chair, Philanthropy" },
    { name: "Inge Duran", years: "2002–2005", currentPosition: "Business Consultant" },
    { name: "Angela Lopez Pedrana", years: "2001–2004", currentPosition: "ESL Professor" },
    { name: "Cari Kenner", years: "2001–2003", currentPosition: "Literacy Professor" },
  ];

  const mastersStudents: Student[] = [
    { name: "HyeSeung Lee", years: "2019", currentPosition: "Professor in Indonesia" },
    { name: "Liang Guo", years: "2014", currentPosition: "Medical Doctor" },
    { name: "Le Ha Ly", years: "2013", currentPosition: "Teacher" },
    { name: "Sara Magnero", years: "2012", currentPosition: "Pursuing Ph.D. Degree" },
    { name: "Rachael English", years: "2011", currentPosition: "Teacher" },
    { name: "Michelle Mayes", years: "2011", currentPosition: "Counselor" },
    { name: "Florence Henderson", years: "2010", currentPosition: "Unknown" },
    { name: "Troy Flowers", years: "2010", currentPosition: "AI Education" },
    { name: "Emily Allen", years: "2009", currentPosition: "Pharmacist" },
    { name: "Debra Dettrich", years: "2005", currentPosition: "Professor; retired" },
    { name: "Elena Emits-Henson", years: "2005", currentPosition: "Teacher" },
    { name: "Jennifer Grande", years: "2005", currentPosition: "unknown" },
    { name: "Holly Rice", years: "2004", currentPosition: "Medical Doctor; Medical Center Program" },
    { name: "Dr. Leelama Cherian", years: "2004", currentPosition: "Medical Doctor; Medical Center Program" },
    { name: "Dr. John Coverdale", years: "2004", currentPosition: "Medical Doctor; Medical Center Program" },
    { name: "Dr. Charlene Dewey", years: "2004", currentPosition: "Medical Doctor; Medical Center Program" },
    { name: "Patrick Dunican", years: "2004", currentPosition: "Executive Chairman" },
    { name: "Laura Lopez", years: "2004", currentPosition: "Founder, UHCL Events" },
    { name: "Zheng Ying Bao", years: "2004", currentPosition: "Professor" },
    { name: "Amanda Esridge-Johnson", years: "2004", currentPosition: "Teacher" },
    { name: "Tim Martindell", years: "2004", currentPosition: "Teacher; Private School" },
    { name: "Theresa Murphy", years: "2004", currentPosition: "Occupational Therapist" },
    { name: "Dominique Newton", years: "2004", currentPosition: "Professor" },
    { name: "Shelley Pickett", years: "2004", currentPosition: "Nursing Education" },
    { name: "LaTisha Williams", years: "2004", currentPosition: "Business Compliance" },
    { name: "Ketra Anthony", years: "2003", currentPosition: "Ph.D. Degree" },
    { name: "Caroline Landrum", years: "2003", currentPosition: "Retired Educator" },
    { name: "KaRhonda Porter", years: "2003", currentPosition: "Teacher" },
    { name: "Minh Ha Breitigan", years: "2005", currentPosition: "Administration" },
  ];

  const externalExaminations: ExternalExamination[] = [
    { name: "Liyuen E", role: "Doctoral Student", university: "University of Helsinki", country: "Finland", year: "2025" },
    { name: "Emma Chen", role: "Doctoral Student", university: "University of Saskatchewan", country: "Canada", year: "2023" },
    { name: "Evgenia Lavrenteva", role: "Doctoral Student", university: "University of Haifa", country: "Israel", year: "2020" },
    { name: "Carmen Gallego", role: "Doctoral Student", university: "University of Seville", country: "Spain", year: "2018" },
    { name: "Momina Khan", role: "Doctoral Student", university: "University of Saskatchewan", country: "Canada", year: "2018" },
    { name: "Cynthia Zu", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2018" },
    { name: "Brian Lewis", role: "Doctoral Student", university: "University of Regina", country: "Canada", year: "2018" },
    { name: "Ester Koilis", role: "Doctoral Student", university: "University of Haifa", country: "Israel", year: "2018" },
    { name: "Mike Dubnewick", role: "Doctoral Student", university: "University of Alberta", country: "Canada", year: "2018" },
    { name: "Engin Karadum", role: "Doctoral Student", university: "University of Houston", country: "USA", year: "2018" },
    { name: "Nicole Ira Aharonian", role: "Doctoral Student", university: "Monash University", country: "Australia", year: "2017" },
    { name: "Qian Yang", role: "Doctoral Student", university: "East China Normal University", country: "China", year: "2017" },
    { name: "Ju Huang", role: "Doctoral Student", university: "University of Windsor", country: "Canada", year: "2017" },
    { name: "Riaz Hussein", role: "Doctoral Student", university: "Aga Khan University", country: "Pakistan", year: "2016" },
    { name: "Guming Zhou", role: "Post-Doctoral Fellow", university: "University of Alberta", country: "Canada", year: "2009" },
    { name: "Donald Halquist", role: "Doctoral Student", university: "University of New Mexico", country: "USA", year: "2008" },
    { name: "Nathalie Graham", role: "Doctoral Student", university: "St. Francis Xavier University", country: "Canada", year: "2007" },
    { name: "Elaine Chan", role: "Post-Doctoral Fellow", university: "University of Nebraska-Lincoln", country: "USA", year: "2006" },
    { name: "Ann Moore", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2006" },
    { name: "Debbie McIsaac", role: "Master's Student", university: "St. Francis Xavier University", country: "Canada", year: "2005" },
    { name: "Gail MacDougall", role: "Master's Student", university: "St Francis Xavier University", country: "Canada", year: "2005" },
    { name: "Siu Man Wong", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2005" },
    { name: "Po Wah Chan", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2004" },
    { name: "Seowoen Park", role: "Doctoral Student", university: "University of Alberta", country: "Canada", year: "2004" },
    { name: "Joan Vinall-Cox", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2004" },
    { name: "Jack Brown", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2003" },
    { name: "Marilyn McLean", role: "Master's Student", university: "St. Francis Xavier University", country: "Canada", year: "2003" },
    { name: "Vincent Tse", role: "Doctoral Student", university: "University of Toronto", country: "Canada", year: "2002" },
    { name: "Janet Hamner", role: "Doctoral Student", university: "University of Texas at Austin", country: "USA", year: "2001" },
  ];

  // Post-Doctoral Advisor
  const postDocAdvisors: Student[] = [
    { name: "Puskar Joshi", years: "2023–2024", currentPosition: "Post-Doc" },
    { name: "Hulya Avci", years: "2022–2024", currentPosition: "Post-Doc" },
    { name: "Karla Garza", years: "2021–2023", currentPosition: "Post-Doc" },
    { name: "Jing Li", years: "2014–2018", currentPosition: "China's Super Post-Doc" },
    { name: "Gayle Curtis", years: "2010–2013", currentPosition: "Post-Doc Associate" },
  ];

  const phdCommittee2020s: Student[] = [
    { name: "DaJuana Fontenot", years: "2025" },
    { name: "Sheneria Perry", years: "Current" },
    { name: "Jeff Keese", years: "2019" },
  ];

  const phdCommittee2010s: Student[] = [
    { name: "Lauren Williams", years: "2017" },
    { name: "Kim Wright", years: "2016" },
  ];

  const phdCommittee2000s: Student[] = [
    { name: "Example Student", years: "2005" },
  ];

  const filterCounts = {
    "PhD Advisor": phdInProgress.length + phdCompleted.length,
    "PhD Committee": phdCommittee2020s.length + phdCommittee2010s.length + phdCommittee2000s.length,
    "Master's Advisor": mastersStudents.length,
    "External Examiner": externalExaminations.length,
    "Post-Doctoral Advisor": postDocAdvisors.length,
    "Graduate Assessments": 150, // 70+ proposals + 80+ candidacy
  };

  const filterButtons: FilterType[] = [
    "All",
    "PhD Advisor",
    "PhD Committee",
    "Master's Advisor",
    "External Examiner",
    "Post-Doctoral Advisor",
    "Graduate Assessments",
  ];

  const getCountryFlag = (country: string): string => {
    const flags: Record<string, string> = {
      Finland: "🇫🇮",
      Canada: "🇨🇦",
      Israel: "🇮🇱",
      USA: "🇺🇸",
      Spain: "🇪🇸",
      Australia: "🇦🇺",
      China: "🇨🇳",
      Pakistan: "🇵🇰",
    };
    return flags[country] || "🌍";
  };

  const filterStudents = (students: Student[]) => {
    if (!searchQuery) return students;
    return students.filter((student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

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
              <GraduationCap className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Student Supervision
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter max-w-3xl mx-auto">
              Preparing the next generation of researchers, educators & leaders.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Craig has supported over 100 graduate researchers as they advanced into impactful careers across the world.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Highlights */}
      <section className="py-12 bg-gradient-to-br from-gold/10 via-lime/5 to-gold/10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {highlightCards.map((card, index) => {
                const Icon = card.icon;
                const isActive = index === currentHighlight;
                return (
                  <div
                    key={index}
                    className={`bg-white border-2 rounded-xl p-6 transition-all duration-500 ${
                      isActive
                        ? "border-lime shadow-glow scale-105"
                        : "border-sage-light hover:border-lime/50"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-lime/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-lime" />
                    </div>
                    <h3 className="text-lg font-merriweather font-bold text-sage-dark mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-sage-medium font-inter">{card.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filters UI */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b-2 border-sage-light shadow-sm">
        <div className="container mx-auto px-6 lg:px-12 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {filterButtons.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => handleFilterClick(filter)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold font-inter transition-all duration-300 ${
                      activeFilter === filter
                        ? "bg-lime text-sage-dark shadow-soft"
                        : "bg-sage-light text-sage-medium hover:bg-sage-medium hover:text-white"
                    }`}
                  >
                    {filter}
                    {filter !== "All" && (
                      <span className="ml-2 px-2 py-0.5 rounded-full bg-white/30 text-xs">
                        {filterCounts[filter as keyof typeof filterCounts]}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-sage-medium" />
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-sage-light rounded-full focus:outline-none focus:border-lime text-sm font-inter"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PhD Advisor - In Progress */}
      <section
        id="phd-advisor"
        className="py-24 bg-white"
        ref={(el) => (sectionRefs.current["phd-in-progress"] = el)}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("phd-in-progress")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  PhD Advisor — In Progress
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter mb-6">
                Total currently supervised: {phdInProgress.length}
              </p>
            </div>

            <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-sage-light/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Role
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Years
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-light">
                    {filterStudents(showAllPhdInProgress ? phdInProgress : phdInProgress.slice(0, 5)).map((student, index) => (
                      <tr
                        key={index}
                        className="hover:bg-lime/5 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-inter text-sage-dark font-medium">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.role}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.years}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {phdInProgress.length > 5 && (
              <div className="text-center">
                <Button
                  onClick={() => setShowAllPhdInProgress(!showAllPhdInProgress)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllPhdInProgress ? "See Less" : `See More (${phdInProgress.length - 5} more)`}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PhD Advisor - Completed */}
      <section className="py-24 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["phd-completed"] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("phd-completed")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  PhD Advisor — Completed
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter mb-6">
                Total PhD supervisees: {phdCompleted.length} (Chair, Co-chair & transfer included)
              </p>
            </div>

            <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-sage-light/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Current Position
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Years
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-light">
                    {filterStudents(showAllPhdCompleted ? phdCompleted : phdCompleted.slice(0, 5)).map((student, index) => (
                      <tr
                        key={index}
                        className="hover:bg-lime/5 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-inter text-sage-dark font-medium">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.currentPosition && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-4 h-4 text-lime" />
                              {student.currentPosition}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.years}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {phdCompleted.length > 5 && (
              <div className="text-center">
                <Button
                  onClick={() => setShowAllPhdCompleted(!showAllPhdCompleted)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllPhdCompleted ? "See Less" : `See More (${phdCompleted.length - 5} more)`}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Master's Advisor */}
      <section
        id="masters-advisor"
        className="py-24 bg-white"
        ref={(el) => (sectionRefs.current["masters"] = el)}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("masters")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  Master's Advisor
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter mb-6">
                Total Master's supervisees: {mastersStudents.length}
              </p>
            </div>

            <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-sage-light/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Year Graduated
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Current Role
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-light">
                    {filterStudents(showAllMastersStudents ? mastersStudents : mastersStudents.slice(0, 4)).map((student, index) => (
                      <tr
                        key={index}
                        className="hover:bg-lime/5 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-inter text-sage-dark font-medium">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.years}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.currentPosition}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {mastersStudents.length > 4 && (
              <div className="text-center">
                <Button
                  onClick={() => setShowAllMastersStudents(!showAllMastersStudents)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllMastersStudents ? "See Less" : `See More (${mastersStudents.length - 4} more)`}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* External Examiner */}
      <section
        id="external-examiner"
        className="py-24 bg-gradient-to-br from-sage-dark/95 via-sage-dark/90 to-dark-academic/85"
        ref={(el) => (sectionRefs.current["external"] = el)}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("external")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <Globe2 className="w-6 h-6 text-red-400" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-white">
                  External Examiner
                </h2>
              </div>
              <p className="text-lg text-white/80 font-inter mb-2">
                Global recognition — International + National
              </p>
              <p className="text-lg text-white/80 font-inter mb-6">
                Total: {externalExaminations.length} external examinations
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {(showAllExternalExaminers ? externalExaminations : externalExaminations.slice(0, 6)).map((exam, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-6 hover:border-lime transition-all duration-500"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-3xl">{getCountryFlag(exam.country)}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-merriweather font-bold text-white mb-1">
                        {exam.name}
                      </h3>
                      <p className="text-sm text-white/80 font-inter mb-1">{exam.role}</p>
                      <p className="text-sm text-white/70 font-inter italic">{exam.university}</p>
                      <p className="text-xs text-white/60 font-inter mt-1">{exam.country}</p>
                    </div>
                  </div>
                  <p className="text-sm text-lime font-semibold font-inter">{exam.year}</p>
                </div>
              ))}
            </div>

            {externalExaminations.length > 6 && (
              <div className="text-center">
                <Button
                  onClick={() => setShowAllExternalExaminers(!showAllExternalExaminers)}
                  variant="outline"
                  className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                >
                  {showAllExternalExaminers ? "See Less" : `See More (${externalExaminations.length - 6} more)`}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Post-Doctoral Advisor */}
      <section
        id="post-doc"
        className="py-24 bg-white"
        ref={(el) => (sectionRefs.current["postdoc"] = el)}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("postdoc")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-yellow-600" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  Post-Doctoral Advisor
                </h2>
              </div>
            </div>

            <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-sage-light/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Current Position
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-sage-dark font-inter">
                        Years
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-light">
                    {filterStudents(postDocAdvisors).map((student, index) => (
                      <tr
                        key={index}
                        className="hover:bg-lime/5 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-inter text-sage-dark font-medium">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.currentPosition}
                        </td>
                        <td className="px-6 py-4 text-sm font-inter text-sage-medium">
                          {student.years}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PhD Committee Member */}
      <section
        id="phd-committee"
        className="py-24 bg-gradient-to-br from-sage-light/30 via-white to-sage-light/30"
        ref={(el) => (sectionRefs.current["committee"] = el)}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("committee")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  PhD Committee Member
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter mb-6">
                Long list — grouped by decade (collapsed by default)
              </p>
            </div>

            <div className="space-y-4">
              {/* 2020s */}
              <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleAccordion("2020s")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sage-light/30 transition-colors"
                >
                  <span className="text-lg font-merriweather font-bold text-sage-dark">
                    2020s — Committee Member ({phdCommittee2020s.length})
                  </span>
                  {expandedAccordions.has("2020s") ? (
                    <ChevronUp className="w-5 h-5 text-sage-medium" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-medium" />
                  )}
                </button>
                {expandedAccordions.has("2020s") && (
                  <div className="px-6 py-4 border-t border-sage-light">
                    <div className="space-y-2">
                      {phdCommittee2020s.map((student, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2 hover:bg-lime/5 px-3 rounded"
                        >
                          <span className="text-sm font-inter text-sage-dark font-medium">
                            {student.name}
                          </span>
                          <span className="text-sm font-inter text-sage-medium">{student.years}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 2010s */}
              <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleAccordion("2010s")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sage-light/30 transition-colors"
                >
                  <span className="text-lg font-merriweather font-bold text-sage-dark">
                    2010s — Committee Member ({phdCommittee2010s.length})
                  </span>
                  {expandedAccordions.has("2010s") ? (
                    <ChevronUp className="w-5 h-5 text-sage-medium" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-medium" />
                  )}
                </button>
                {expandedAccordions.has("2010s") && (
                  <div className="px-6 py-4 border-t border-sage-light">
                    <div className="space-y-2">
                      {phdCommittee2010s.map((student, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2 hover:bg-lime/5 px-3 rounded"
                        >
                          <span className="text-sm font-inter text-sage-dark font-medium">
                            {student.name}
                          </span>
                          <span className="text-sm font-inter text-sage-medium">{student.years}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 2000s */}
              <div className="bg-white border-2 border-sage-light rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleAccordion("2000s")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sage-light/30 transition-colors"
                >
                  <span className="text-lg font-merriweather font-bold text-sage-dark">
                    2000s — Committee Member ({phdCommittee2000s.length})
                  </span>
                  {expandedAccordions.has("2000s") ? (
                    <ChevronUp className="w-5 h-5 text-sage-medium" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-medium" />
                  )}
                </button>
                {expandedAccordions.has("2000s") && (
                  <div className="px-6 py-4 border-t border-sage-light">
                    <div className="space-y-2">
                      {phdCommittee2000s.map((student, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2 hover:bg-lime/5 px-3 rounded"
                        >
                          <span className="text-sm font-inter text-sage-dark font-medium">
                            {student.name}
                          </span>
                          <span className="text-sm font-inter text-sage-medium">{student.years}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Graduate Research Assessments */}
      <section
        id="graduate-assessments"
        className="py-24 bg-white"
        ref={(el) => (sectionRefs.current["assessments"] = el)}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has("assessments")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-brown-500/20 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-brown-600" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                  Graduate Research Assessments
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter mb-6">
                Proposals + Candidacy Defenses
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-sage-light/30 to-white border-2 border-sage-light rounded-xl p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-lime" />
                </div>
                <p className="text-4xl font-merriweather font-bold text-sage-dark mb-2">70+</p>
                <p className="text-lg text-sage-medium font-inter">Proposal Defenses</p>
              </div>

              <div className="bg-gradient-to-br from-sage-light/30 to-white border-2 border-sage-light rounded-xl p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-lime" />
                </div>
                <p className="text-4xl font-merriweather font-bold text-sage-dark mb-2">80+</p>
                <p className="text-lg text-sage-medium font-inter">Candidacy Defenses</p>
              </div>
            </div>

            <div className="bg-sage-light/20 border-2 border-sage-light rounded-xl p-6 text-center">
              <p className="text-sm text-sage-medium font-inter italic">
                Detailed record available upon request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-sage-dark/95 to-dark-academic/90">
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
              Dr. Craig is committed to nurturing confident scholars whose stories shape the future of education.
            </p>
            <Button
              asChild
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              <Link to="/mentorship/leadership">
                Leadership & Service <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StudentSupervision;

