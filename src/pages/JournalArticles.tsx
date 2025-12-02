import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, ChevronDown, BookOpen, Award, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const JournalArticles = () => {
  const [showAllRefereed, setShowAllRefereed] = useState(false);
  const [showAllInvited, setShowAllInvited] = useState(false);
  const [showAllReprints, setShowAllReprints] = useState(false);
  const [showAllProfessional, setShowAllProfessional] = useState(false);

  const scrollToRefereed = () => {
    document.getElementById('refereed')?.scrollIntoView({ behavior: 'smooth' });
  };

  // High Impact Refereed Journal Articles
  const refereedArticles = [
    {
      year: "2025",
      authors: "Zhong, L., & Craig, C. J.",
      title: "A narrative inquiry into the cultivation of a classroom knowledge community",
      journal: "Education Sciences",
      details: "15(7), 911",
      impact: "IF 2.6; Q1",
      award: "Selected for Outstanding Researcher Award"
    },
    {
      year: "2025",
      authors: "Lee, Y., Craig, C. J., & Zou, Y.",
      title: "'I feel I am more open-minded than before': An international journey of becoming an educational researcher",
      journal: "Teachers and Teaching: Theory and Practice",
      impact: "IF 1.9, Q1"
    },
    {
      year: "2025",
      authors: "Craig, C. J., Williams III, J. & Hill-Jackson, V.",
      title: "Dead spaces: What are they? How can they be overcome?",
      journal: "Journal of Teacher Education",
      impact: "IF 4.1, Q1",
      note: "7th most read article in the Journal of Teacher Education"
    },
    {
      year: "2025",
      authors: "Orland-Barak, L., Craig, C. J., & Hill-Jackson",
      title: "What matters for mentors as knowledge mobilizers: Are they easy riders?",
      journal: "Journal of Teacher Education",
      details: "75(1), 5-11",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2024",
      authors: "Craig, C. J., You, J., Zou Y., Curtis, G., & Poimbeauf, R.",
      title: "Fishing for topics in teaching and teacher education: Finding stories worth telling in teaching and teacher education",
      journal: "International Journal of Qualitative Methods",
      impact: "IF 3.8, Q1"
    },
    {
      year: "2024",
      authors: "Craig, C. J., Evans, P., Stokes, D., McAlister-Shields, L. & Curtis, G.",
      title: "Multi-layered mentoring: Exemplars from a U.S. STEM teacher education program",
      journal: "Teachers & Teaching: Theory and Practice",
      details: "30(3), 241-270",
      impact: "IF 1.9, Q1",
      award: "AERA Narrative Research SIG Outstanding Publication Award"
    },
    {
      year: "2024",
      authors: "Day, C., Edwards, D., Hill-Jackson, V., Cardinal, T., & Craig, C. J.",
      title: "Engagement matters: Reimagining family, school, and community relations in teacher education to improve student outcomes",
      journal: "Journal of Teacher Education",
      details: "75(4), 365-368",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2024",
      authors: "O'Meara, J., Rizvi, M., Flores, M., Craig, C. J., Samuels, J. & Hill-Jackson, V.",
      title: "A quality teacher in every classroom: Increasing teacher educator engagement in holistic teacher policy development",
      journal: "Journal of Teacher Education",
      details: "75(3), 253-260",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2024",
      authors: "Hill-Jackson, V., & Craig, C. J.",
      title: "Where the good ideas are: 75 years of the Journal of Teacher Education",
      journal: "Journal of Teacher Education",
      details: "75(2), 129-140",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2023",
      authors: "Flores, M. A., & Craig, C. J.",
      title: "Reimagining teacher education in light of the teacher shortage and the aftershock of COVID-19: Adjusting to a rapidly shifting world",
      journal: "European Journal of Teacher Education",
      details: "46(5), 772-788",
      impact: "IF 3.1, Q1",
      award: "ISATT Outstanding Publication Award; Citations in 93rd percentile"
    },
    {
      year: "2023",
      authors: "Yalvac, B., Craig, C. J. & Hill-Jackson, V.",
      title: "Inquiry: Toward problem-posing education for teachers",
      journal: "Journal of Teacher Education",
      details: "74(5), 417-421",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2023",
      authors: "Craig, C. J., Flores, M., & Orland-Barak, L.",
      title: '"A life of optimism": International legacy and scholarly impact of Miriam Ben-Peretz',
      journal: "Journal of Curriculum Studies",
      details: "55(6), 734-745",
      impact: "IF 2.0, Q2"
    },
    {
      year: "2023",
      authors: "McDonough, K., Nieto, S., Hill-Jackson, V. & Craig, C. J.",
      title: "Placing equity front and center for teacher education in a time of crisis",
      journal: "Journal of Teacher Education",
      details: "74(3), 293-298",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2023",
      authors: "Craig, C. J., Hill-Jackson, V., & Kwok, A.",
      title: "Teacher shortages: What are we short of?",
      journal: "Journal of Teacher Education",
      details: "74(3), 209-213",
      impact: "IF 4.1, Q1",
      note: "Most read JTE article in 2023; 2nd most cited article; Citations in 99th percentile"
    },
    {
      year: "2023",
      authors: "Gangone, L. M., Fenwick, L. T., Craig, C. J., & Hill-Jackson, V.",
      title: "75 years of transforming teacher education",
      journal: "Journal of Teacher Education",
      details: "74(2), 117-122",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2023",
      authors: "Kelley, M., Craig, C. J., & Curtis, G.",
      title: "Examining gender issues in education: Exploring confounding experiences on three female educators' professional knowledge landscapes",
      journal: "Frontiers in Education",
      details: "8(1), 1162523",
      impact: "IF 1.9, Q2"
    },
    {
      year: "2023",
      authors: "Li, J., & Craig, C. J.",
      title: "A beginning teacher's living of counter stories in a high-needs school in rural China",
      journal: "Research Papers in Education",
      details: "38(1), 1-20",
      impact: "IF 1.8, Q1"
    },
    {
      year: "2022",
      authors: "Kelley, M., Curtis, G. A., Craig, C. J., Reid, D., & Easley, A.",
      title: "Reflection through critical friendship: Promoting growth of teachers",
      journal: "Frontiers in Teacher Education",
      details: "7, 1056471",
      impact: "IF 2.3, Q2"
    },
    {
      year: "2022",
      authors: "Hill-Jackson, V., & Craig, C. J.",
      title: "(Re) Constructing teacher knowledge: Old quests for new reform",
      journal: "Journal of Teacher Education",
      details: "74(1), 5-9",
      impact: "IF 4.1, Q1"
    },
    {
      year: "2022",
      authors: "Craig, C. J., Li, J., Rios, A., Lee, H., & Verma, R.",
      title: "Wounded healer: The impact of a grant-supported scholarship on an underrepresented STEM student's career and life",
      journal: "Frontiers in Teacher Education",
      details: "7, 1043518",
      impact: "IF 2.3, Q2"
    }
  ];

  const moreRefereedArticles = [
    {
      year: "2022",
      authors: "Cochran-Smith, M., Craig, C. J., Orland-Barak, L., Cole, C., & Hill-Jackson, V.",
      title: "Agents, agency, and teacher education",
      journal: "Journal of Teacher Education",
      details: "73(5), 445-448",
      impact: "IF 4.1, Q1",
      note: "6th most cited article"
    },
    {
      year: "2020",
      authors: "Craig, C. J.",
      title: '"Data is [G]od": The influence of cumulative policy reforms on teachers\' knowledge in an urban middle school in the United States',
      journal: "Teaching and Teacher Education",
      details: "93, 103027",
      impact: "IF 3.272, Q1",
      award: "AERA Division K Exemplary Research in Teaching and Teacher Education Award"
    },
    {
      year: "2019",
      authors: "Craig, C. J., Evans, P., Verma, R., Stokes, D., & Li, J.",
      title: "A tribute to unsung teachers: Teachers' influences on students enrolling in STEM programs with the intent of entering STEM careers",
      journal: "European Journal of Teacher Education",
      details: "42(3), 335-358",
      impact: "IF 2.286, Q1",
      award: "AERA Narrative Research SIG Outstanding Publication Award"
    },
    {
      year: "2018",
      authors: "Craig, C. J., You, J., Zou, Y., Verma, R., Stokes, D., Evans, P., & Curtis, G.",
      title: "The embodied nature of narrative knowledge: A cross-study analysis of embodied knowledge in teaching, learning, and life",
      journal: "Teaching and Teacher Education",
      details: "71, 329-340",
      impact: "IF 3.12, Q1",
      award: "AERA Narrative SIG Outstanding Research Paper Award"
    },
    {
      year: "2013",
      authors: "Craig, C. J.",
      title: 'Coming to know in the "eye of the storm": A beginning teacher\'s introduction to different versions of teacher community',
      journal: "Teaching and Teacher Education",
      details: "29(1), 25-38",
      impact: "IF 3.9, Q1",
      award: "ISATT Outstanding Publication Award"
    },
    {
      year: "2012",
      authors: "Craig, C. J.",
      title: "Butterfly under a pin: An emergent teacher image amid mandated curriculum reform",
      journal: "Journal of Educational Research",
      details: "105(2), 90-101",
      impact: "IF 1.197, Q1",
      award: "AERA Narrative SIG Outstanding Research Paper Award"
    },
    {
      year: "2009",
      authors: "Craig, C. J.",
      title: "The contested classroom space: A decade of lived education policy in Texas schools",
      journal: "American Educational Research Journal",
      details: "46(4), 1034-1059",
      impact: "IF 2.964, Q1"
    }
  ];

  // Invited Review Essays
  const invitedReviews = [
    {
      year: "2021",
      authors: "Flores, M. & Craig, C. J.",
      title: "Review of the book Teach for All counter-narratives",
      journal: "Teachers College Record: The Voice of Scholarship in Education",
      impact: "IF 1.9; Q2"
    },
    {
      year: "2014",
      authors: "Craig, C. J.",
      title: "Review of 'Teaching, Learning, and Visual Literacy: The Dual Role of Visual Representation' by Billie Eilam",
      journal: "Education Review",
      impact: "IF 3.4; Q1"
    },
    {
      year: "2011",
      authors: "Craig, C. J.",
      title: "Shifting polarized positions: A narrative approach in teacher education: An essay review",
      journal: "Teaching and Teacher Education",
      impact: "IF 4.1; Q1"
    },
    {
      year: "2010",
      authors: "Craig, C. J.",
      title: "'Teachers as learners: Critical discourse on challenges and opportunities': A book review",
      journal: "Teaching and Teacher Education",
      details: "26(7), 1490-1492",
      impact: "IF 4.1; Q1"
    },
    {
      year: "2010",
      authors: "Craig, C. J.",
      title: "'Learning to mentor-as-praxis: Foundations for a curriculum in teacher education': A book review",
      journal: "Teachers College Record",
      impact: "IF 1.9; Q2"
    },
    {
      year: "2010",
      authors: "Craig, C. J.",
      title: "'The humanistic teacher: First the child, Then curriculum': An essay review",
      journal: "Teaching and Teacher Education",
      details: "26(3), 742-743",
      impact: "IF 4.1; Q1"
    },
    {
      year: "2009",
      authors: "Craig, C. J.",
      title: "'Policymaking in education: A holistic approach in response to global changes': An essay review",
      journal: "Teachers College Record",
      impact: "IF 1.9; Q2"
    },
    {
      year: "2007",
      authors: "Craig, C. J.",
      title: "'Composing diverse: A review",
      journal: "Canadian Journal of Education",
      details: "30(1), 377-380",
      impact: "IF .80; Q3"
    },
    {
      year: "2004",
      authors: "Craig, C. J.",
      title: "'Teacher learning for educational change': A review",
      journal: "Teachers and Teaching: Theory and Practice",
      details: "10(4), 448-451",
      impact: "IF 1.9; Q1"
    },
    {
      year: "2004",
      authors: "Craig, C. J.",
      title: "Questions, wonders and ponders: The problem of context, the practice of teaching, and 'Effective Change in Schools'",
      journal: "Teachers and Teaching: Theory and Practice",
      details: "10(1), 99-101",
      impact: "IF 1.9; Q1"
    }
  ];

  // Reviews of Dr. Craig's Work
  const reviewsOfWork = [
    {
      year: "2021",
      title: "Commonalities and variegations: Notes on the maturation of narrative research",
      author: "Barone, T.",
      journal: "Teaching and Teacher Education"
    },
    {
      year: "2020",
      title: "Book review: Facing challenges and complexities in retention of novice teachers",
      author: "Aggarwal, J. & Mahouachi, E.",
      journal: "London Review of Education",
      details: "18(3), 524–6"
    },
    {
      year: "2016",
      title: "The career trajectories of English language teachers: A review",
      author: "Lewis, M.",
      journal: "Teacher Trainer",
      details: "31(2), 25-26"
    },
    {
      year: "2011",
      title: "On the necessity of social imagination: Self-study reveals why it is essential",
      author: "Manke, M.",
      journal: "American Educational Research Association paper presentation"
    },
    {
      year: "2009",
      title: "Commonalities and variegations: Notes on the maturation of the field of narrative research",
      author: "Barone, T.",
      journal: "Journal of Educational Research",
      details: "103(2), 149-153"
    },
    {
      year: "2009",
      title: "Bridging policy and professional pedagogy in teaching and teacher education: Buffering learning by educating teachers as curriculum makers",
      author: "Grimmett, P et al.",
      journal: "Curriculum Inquiry",
      details: "39(1), 125-143"
    }
  ];

  // Reprinted Journal Articles
  const reprintedArticles = [
    {
      year: "2018",
      title: "Story Constellations: Contextualizing Teachers' Knowledge",
      originalJournal: "Teaching and Teacher Education",
      reprintJournal: "Chinese Education Journal",
      country: "China",
      flag: "🇨🇳",
      nativeLanguage: "中国教育杂志"
    },
    {
      year: "2019",
      title: "Knowledge Communities in Practice",
      originalJournal: "Journal of Curriculum Studies",
      reprintJournal: "European Teacher Education Quarterly",
      country: "Europe",
      flag: "🇪🇺",
      nativeLanguage: "European Teacher Education Quarterly"
    },
    {
      year: "2015",
      title: "Teacher as Curriculum Maker",
      originalJournal: "Teaching and Teacher Education",
      reprintJournal: "Canadian Education Review",
      country: "Canada",
      flag: "🇨🇦",
      nativeLanguage: "Revue canadienne de l'éducation"
    }
  ];

  // Professional/Non-Refereed Articles  
  const professionalArticles = [
    {
      year: "2012",
      authors: "Gallavan, N. P., & Craig, C. J.",
      title: "Section I. Culture, family, and social justice",
      journal: "Action in Teacher Education",
      details: "34(5-6), 398-400",
      impact: "IF 0.584; Q2"
    },
    {
      year: "2012",
      authors: "Craig, C. J., & Gallavan, N. P.",
      title: "Section II. Programs",
      journal: "Action in Teacher Education",
      details: "34(5-6), 483-484",
      impact: "IF 0.584; Q2"
    },
    {
      year: "2011",
      authors: "Craig, C. J., & Gallavan, N. P.",
      title: "Section I. Self-Identity",
      journal: "Action in Teacher Education",
      details: "33(5-6), 414-415",
      impact: "IF 0.584; Q2"
    },
    {
      year: "2011",
      authors: "Gallavan, N., & Craig, C. J.",
      title: "Section IV. Global Connections",
      journal: "Action in Teacher Education",
      details: "33(5-6), 598-600",
      impact: "IF 0.584; Q2"
    },
    {
      year: "2009",
      authors: "Craig, C. J.",
      title: "Democracy, teacher education, and John Dewey: A personal perspective",
      journal: "Teacher Education and Practice",
      details: "22(4), 447-449",
      impact: "IF 0.208; Q4"
    },
    {
      year: "2007",
      authors: "Craig, C. J.",
      title: "School as parkland: Re-Storying the story of Cochrane School",
      journal: "Teacher Education and Practice",
      details: "20(2), 131-147"
    },
    {
      year: "2007",
      authors: "Craig, C. J.",
      title: "Excavating teacher knowledge in reforming school contexts: A Collaborative Approach",
      journal: "Curriculum and Teaching Dialogue",
      details: "9(1-2) 65-78"
    },
    {
      year: "2006",
      authors: "Craig, C. J.",
      title: "Musings on the margins: Curriculum and teaching in an age of school reform",
      journal: "Curriculum and Teaching Dialogue",
      details: "8(1/2), 3-14"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover opacity-30"
          style={{ 
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
            filter: 'blur(2px)'
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/85 via-sage-dark/95 to-sage-dark" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8 shadow-soft">
              <FileText className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6">
              Journal <span className="text-primary italic">Articles</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed">
              Exploring decades of scholarship through narrative inquiry, teacher education, and curriculum research — published across the world's leading academic journals.
            </p>
            
            <Button 
              onClick={scrollToRefereed}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-soft"
            >
              View Refereed Articles →
            </Button>
          </div>
        </div>
      </section>

      {/* Refereed Journal Articles */}
      <section id="refereed" className="py-24 bg-sage-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif text-sage-dark">
                  Refereed Journal Articles
                </h2>
                <p className="text-muted-foreground mt-2">High-impact peer-reviewed scholarship</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {refereedArticles.map((article, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-8 hover:border-primary hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <span className="text-2xl font-bold text-primary">{article.year}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">{article.authors}</p>
                      <h3 className="text-xl font-bold text-foreground mb-3 leading-relaxed group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-secondary mb-2 italic">{article.journal}</p>
                      {article.details && (
                        <p className="text-sm text-muted-foreground mb-2">{article.details}</p>
                      )}
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary">
                          {article.impact}
                        </span>
                        {article.award && (
                          <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary">
                            🏆 {article.award}
                          </span>
                        )}
                        {article.note && (
                          <span className="text-sm text-muted-foreground italic">
                            {article.note}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {showAllRefereed && moreRefereedArticles.map((article, index) => (
                <div
                  key={`more-${index}`}
                  className="bg-card border border-border rounded-2xl p-8 hover:border-primary hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <span className="text-2xl font-bold text-primary">{article.year}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">{article.authors}</p>
                      <h3 className="text-xl font-bold text-foreground mb-3 leading-relaxed group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-secondary mb-2 italic">{article.journal}</p>
                      {article.details && (
                        <p className="text-sm text-muted-foreground mb-2">{article.details}</p>
                      )}
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary">
                          {article.impact}
                        </span>
                        {article.award && (
                          <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary">
                            🏆 {article.award}
                          </span>
                        )}
                        {article.note && (
                          <span className="text-sm text-muted-foreground italic">
                            {article.note}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button
                onClick={() => setShowAllRefereed(!showAllRefereed)}
                variant="outline"
                className="px-8 py-3 transition-all duration-300"
              >
                {showAllRefereed ? 'Show Less' : 'See All Refereed Articles'} 
                <ChevronDown className={`ml-2 w-5 h-5 transition-transform ${showAllRefereed ? 'rotate-180' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Invited Review Essays */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,transparent_48%,hsl(var(--primary))_48%,hsl(var(--primary))_52%,transparent_52%)] bg-[length:40px_40px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif text-sage-dark">
                  Invited Review Essays
                </h2>
                <p className="text-muted-foreground mt-2">Scopus-ranked journal contributions</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(showAllInvited ? invitedReviews : invitedReviews.slice(0, 6)).map((review, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-primary">{review.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                    {review.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">{review.authors}</p>
                  <p className="text-secondary mb-2 italic text-sm">{review.journal}</p>
                  {review.details && (
                    <p className="text-xs text-muted-foreground mb-2">{review.details}</p>
                  )}
                  <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-xs text-primary">
                    {review.impact}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button
                onClick={() => setShowAllInvited(!showAllInvited)}
                variant="outline"
                className="px-8 py-3 transition-all duration-300"
              >
                {showAllInvited ? 'Show Less' : 'See More Essays'} 
                <ChevronDown className={`ml-2 w-5 h-5 transition-transform ${showAllInvited ? 'rotate-180' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews of Dr. Craig's Work */}
      <section className="py-24 bg-sage-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Globe2 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif text-sage-dark">
                  Reviews of Dr. Craig's Work
                </h2>
                <p className="text-muted-foreground mt-2">Scholarly impact and recognition</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {reviewsOfWork.map((review, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <span className="text-lg font-bold text-primary">{review.year}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors">
                        {review.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-1">{review.author}</p>
                      <p className="text-secondary italic text-sm">{review.journal}</p>
                      {review.details && (
                        <p className="text-xs text-muted-foreground mt-1">{review.details}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reprinted Journal Articles */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)),transparent_70%)]" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Globe2 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif text-sage-dark">
                  Reprinted Journal Articles
                </h2>
                <p className="text-muted-foreground mt-2">Global reach and international recognition</p>
              </div>
            </div>

            <div className="space-y-4">
              {(showAllReprints ? reprintedArticles : reprintedArticles.slice(0, 3)).map((article, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-8 hover:border-primary hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 mt-1">
                      <span className="text-5xl">{article.flag}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-primary font-bold text-lg">{article.year}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{article.country}</span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <div className="space-y-1 mb-3">
                        <p className="text-sm text-muted-foreground">
                          Originally: <span className="text-secondary italic">{article.originalJournal}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Reprinted in: <span className="text-secondary italic">{article.reprintJournal}</span>
                        </p>
                        {article.nativeLanguage !== article.reprintJournal && (
                          <p className="text-xs text-muted-foreground/70">
                            ({article.nativeLanguage})
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {reprintedArticles.length > 3 && (
              <div className="mt-12 text-center">
                <Button
                  onClick={() => setShowAllReprints(!showAllReprints)}
                  variant="outline"
                  className="px-8 py-3 transition-all duration-300"
                >
                  {showAllReprints ? 'Show Less' : 'View All Reprints'} →
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Professional/Non-Refereed Articles */}
      <section className="py-24 bg-sage-light relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,hsl(var(--primary))_2px,hsl(var(--primary))_3px)] bg-[length:100%_30px]" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif text-sage-dark">
                  Professional Articles
                </h2>
                <p className="text-muted-foreground mt-2">Practice-based scholarship and commentary</p>
              </div>
            </div>

            <div className="space-y-4">
              {(showAllProfessional ? professionalArticles : professionalArticles.slice(0, 5)).map((article, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <span className="text-2xl">🖋️</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-primary font-bold">{article.year}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{article.authors}</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-secondary italic text-sm mb-1">{article.journal}</p>
                      {article.details && (
                        <p className="text-sm text-muted-foreground">{article.details}</p>
                      )}
                      {article.impact && (
                        <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 rounded-lg text-xs text-primary mt-2">
                          {article.impact}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button
                onClick={() => setShowAllProfessional(!showAllProfessional)}
                variant="outline"
                className="px-8 py-3 transition-all duration-300"
              >
                {showAllProfessional ? 'Show Less' : 'View All Professional Writings'} 
                <ChevronDown className={`ml-2 w-5 h-5 transition-transform ${showAllProfessional ? 'rotate-180' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-32 bg-gradient-to-br from-sage-dark via-sage-medium to-sage-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.15),transparent_70%)]" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-serif text-cream mb-8">
              Continue Exploring
            </h2>
            
            <p className="text-xl text-cream/80 mb-12 leading-relaxed">
              Discover Dr. Craig's books, chapters, and collaborations that extend her journal research into the broader world of narrative inquiry and teacher education.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.location.href = '/research/books-authored'}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-soft"
              >
                Explore Books & Chapters →
              </Button>
              <Button 
                onClick={() => window.location.href = '/research'}
                variant="outline"
                className="font-semibold px-10 py-6 text-lg transition-all duration-300 border-cream/30 text-cream hover:bg-cream/10"
              >
                Back to Research Overview
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JournalArticles;
