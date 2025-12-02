import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, BookOpen, Globe, Users, GraduationCap, MapPin, ExternalLink } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Section 1: Introduction - White Background */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="animate-fade-in">
              <img 
                src="/images/dr-craig-new-portrait.jpg" 
                alt="Dr. Cheryl J. Craig"
                className="w-64 h-64 md:w-80 md:h-80 rounded-2xl mx-auto object-cover border-4 border-lime/40 shadow-[0_8px_30px_rgba(201,168,75,0.2)] hover:shadow-[0_12px_40px_rgba(201,168,75,0.3)] transition-all duration-500"
              />
            </div>

            {/* Text */}
            <div className="animate-fade-in space-y-6">
              <h1 className="text-4xl lg:text-5xl font-merriweather font-bold text-sage-dark">
                Dr. Cheryl J. Craig
              </h1>
              <p className="text-xl text-lime font-semibold">
                Professor & Endowed Chair of Curriculum and Teacher Education
              </p>
              <p className="text-lg text-sage-medium">
                Texas A&M University
              </p>
              <p className="text-lg text-sage-dark/80 leading-relaxed font-inter">
                Dr. Cheryl J. Craig is a globally recognized scholar in narrative inquiry, teacher education, and curriculum theory. 
                Her research illuminates how teachers' stories shape professional identity, knowledge, and classroom practice — connecting research, reflection, and reform across continents.
              </p>
              <Button 
                asChild
                className="bg-lime text-sage-dark hover:bg-lime-bright rounded-full px-8 py-6 text-base font-semibold transition-all hover:shadow-[0_0_20px_rgba(201,168,75,0.3)]"
              >
                <Link to="/research">Explore Research Overview →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Education & Contact Information - Sage Background */}
      <section className="py-24 bg-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white mb-12 text-center animate-fade-in">
              About
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 md:items-center">
              {/* Education Section */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="w-8 h-8 text-lime" />
                  <h3 className="text-2xl font-merriweather font-bold text-white">
                    EDUCATION
                  </h3>
                </div>
                <p className="text-sm text-lime/90 font-semibold font-inter mb-6 uppercase tracking-wide">
                  Graduate & Undergraduate
                </p>
                
                <div className="space-y-6">
                  <div className="border-l-2 border-lime/50 pl-4">
                    <p className="text-lime font-semibold font-inter mb-1">1994</p>
                    <p className="text-white/90 font-inter leading-relaxed">
                      Post-Doctoral Studies (Teacher Knowledge/School Context Specialty)
                    </p>
                    <p className="text-white/70 text-sm font-inter mt-1">
                      Supervisor: Dr. F. Michael Connelly, University of Toronto
                    </p>
                  </div>

                  <div className="border-l-2 border-lime/50 pl-4">
                    <p className="text-lime font-semibold font-inter mb-1">1992</p>
                    <p className="text-white/90 font-inter leading-relaxed">
                      University of Alberta - Ph.D. (Research Focus)
                    </p>
                    <p className="text-white/70 text-sm font-inter mt-1">
                      Supervisor: Dr. D. Jean Clandinin, University of Alberta
                    </p>
                  </div>

                  <div className="border-l-2 border-lime/50 pl-4">
                    <p className="text-lime font-semibold font-inter mb-1">1985</p>
                    <p className="text-white/90 font-inter leading-relaxed">
                      Brandon University - Bachelor of Education (Curriculum Specialty)
                    </p>
                  </div>

                  <div className="border-l-2 border-lime/50 pl-4">
                    <p className="text-lime font-semibold font-inter mb-1">1980</p>
                    <p className="text-white/90 font-inter leading-relaxed">
                      University of Calgary - Master of Education (Curriculum/Instruction)
                    </p>
                    <p className="text-white/70 text-sm font-inter mt-1">
                      Supervisor: Dr. R. Carswell, University of Calgary/Gonzaga
                    </p>
                  </div>

                  <div className="border-l-2 border-lime/50 pl-4">
                    <p className="text-lime font-semibold font-inter mb-1">1976</p>
                    <p className="text-white/90 font-inter leading-relaxed mb-2">
                      Brandon University - Education I Certificate
                    </p>
                    <p className="text-white/90 font-inter leading-relaxed">
                      Brandon University - Bachelor of Arts (History; English/Music)
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 animate-fade-in md:mt-8" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-5">
                  <MapPin className="w-7 h-7 text-lime" />
                  <h3 className="text-xl font-merriweather font-bold text-white">
                    Current Position
                  </h3>
                </div>
                
                <div className="space-y-5">
                  <div>
                    <p className="text-white/90 font-inter leading-relaxed mb-2 text-sm">
                      Texas A&M University, Department of Teaching, Learning, & Culture, Teaching and Teacher Education
                    </p>
                    <p className="text-lime font-semibold font-inter mb-2 text-sm">
                      Endowed Chair, Program Lead
                    </p>
                    <p className="text-white/80 text-xs font-inter">
                      4232 Harrington Tower, Texas A&M University<br />
                      College Station TX 77843
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <p className="text-white/90 font-inter mb-3 text-sm">
                      <span className="text-lime font-semibold">Google Scholar Citations:</span> 10,284
                    </p>
                    <p className="text-white/90 font-inter mb-3 text-sm">
                      <span className="text-lime font-semibold">h-index:</span> 48
                    </p>
                    <p className="text-white/90 font-inter mb-3 text-sm">
                      <span className="text-lime font-semibold">i10-index:</span> 126
                    </p>
                    <p className="text-white/90 font-inter text-sm">
                      <span className="text-lime font-semibold">ORCID:</span> 0000-0002-3190-9116
                    </p>
                  </div>

                  <div className="pt-3">
                    <Button 
                      asChild
                      variant="outline"
                      className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark rounded-full px-5 py-2.5 transition-all w-full text-sm"
                    >
                      <Link to="/contact" className="flex items-center justify-center gap-2">
                        Contact Information
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Professional Journey - White Background */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-12 text-center animate-fade-in">
              Academic Leadership & Roles
            </h2>
            
            <div className="space-y-6 mb-12">
              {[
                { year: "2016–present", role: "Professor & Endowed Chair", institution: "Texas A&M University" },
                { year: "2000–2016", role: "Professor, Program Coordinator", institution: "University of Houston" },
                { year: "1997–2000", role: "Clinical Professor & Senior Research Scientist", institution: "Rice University" },
                { year: "Earlier roles", role: "Faculty positions", institution: "University of Alberta and University of Calgary" },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="bg-sage-light border border-sage-medium/20 rounded-xl p-6 hover:border-lime/50 hover:shadow-[0_4px_20px_rgba(201,168,75,0.15)] transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-1">{item.role}</h3>
                      <p className="text-sage-medium font-inter">{item.institution}</p>
                    </div>
                    <span className="text-lime font-semibold font-inter">{item.year}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-sage-dark/5 border border-sage-dark/10 rounded-2xl p-8 md:p-10 animate-fade-in">
              <p className="text-lg text-sage-dark/90 leading-relaxed font-inter mb-4">
                Across four decades, Dr. Craig has led initiatives that connect teacher education, policy, and curriculum reform.
              </p>
              <p className="text-lg text-sage-dark/90 leading-relaxed font-inter">
                She founded the <span className="text-lime font-semibold">Collaborative for Innovation in Teacher Education (CITE)</span>, fostering global partnerships and advancing teacher preparation through narrative inquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Research Focus - Sage Background */}
      <section className="py-24 bg-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white mb-12 text-center animate-fade-in">
              Research & Scholarship
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { icon: Users, title: "Knowledge Communities", desc: "Exploring how educators collaborate and share expertise" },
                { icon: BookOpen, title: "Story Constellations", desc: "Mapping narrative patterns across teaching contexts" },
                { icon: Globe, title: "Teacher-as-Curriculum-Maker", desc: "Understanding how teachers shape lived curricula" },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-lime/50 hover:shadow-[0_8px_30px_rgba(201,168,75,0.2)] transition-all duration-500 animate-fade-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <item.icon className="w-12 h-12 text-lime mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-merriweather font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-white/70 font-inter leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 mb-12 animate-fade-in">
              <p className="text-lg text-white/90 leading-relaxed font-inter mb-4">
                Dr. Craig's scholarship bridges research and practice — exploring how teachers construct and share knowledge within schools and systems. Her signature contributions include innovative frameworks that illuminate the narrative dimensions of teaching.
              </p>
              <p className="text-lg text-white/90 leading-relaxed font-inter">
                With <span className="text-lime font-semibold">300+ publications</span>, her work ranks among the <span className="text-lime font-semibold">top 2% of researchers globally</span> (ScholarGPS, 2024).
              </p>
            </div>

            {/* Pull Quote */}
            <blockquote className="text-center py-12 animate-fade-in">
              <p className="text-2xl md:text-3xl font-merriweather italic text-white mb-6 leading-relaxed">
                "I study the lived rhythms of teachers' experiences — their challenges, joys, and evolving wisdom."
              </p>
              <footer className="text-lime text-lg font-inter">— Dr. Cheryl J. Craig</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Section 5: Awards & Recognition - White Background */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark mb-12 text-center animate-fade-in">
              Awards & Global Recognition
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-sage-light border border-sage-medium/20 rounded-2xl p-8 hover:shadow-[0_8px_30px_rgba(201,168,75,0.15)] transition-all duration-500 animate-fade-in">
                <Award className="w-12 h-12 text-lime mb-6" />
                <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-6">Awards</h3>
                <ul className="space-y-3 text-sage-dark/80 font-inter">
                  <li>• AERA Legacy & Exemplary Research Awards (2021)</li>
                  <li>• ISATT Outstanding Research Award (2023)</li>
                  <li>• AERA Division B Lifetime Achievement Award</li>
                </ul>
              </div>

              <div className="bg-sage-light border border-sage-medium/20 rounded-2xl p-8 hover:shadow-[0_8px_30px_rgba(201,168,75,0.15)] transition-all duration-500 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <Globe className="w-12 h-12 text-lime mb-6" />
                <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-6">Global Reach</h3>
                <ul className="space-y-3 text-sage-dark/80 font-inter">
                  <li>• Keynotes in 20+ countries</li>
                  <li>• Research translated into 6 languages</li>
                  <li>• Top 2% of world scholars (ScholarGPS)</li>
                </ul>
              </div>

              <div className="bg-sage-light border border-sage-medium/20 rounded-2xl p-8 hover:shadow-[0_8px_30px_rgba(201,168,75,0.15)] transition-all duration-500 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <Users className="w-12 h-12 text-lime mb-6" />
                <h3 className="text-2xl font-merriweather font-bold text-sage-dark mb-6">Leadership</h3>
                <ul className="space-y-3 text-sage-dark/80 font-inter">
                  <li>• President, ISATT (2019–2023)</li>
                  <li>• Co-Editor-in-Chief, Journal of Teacher Education (IF 4.1)</li>
                  <li>• Founding Director, CITE</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Service & Editorship - Sage Background */}
      <section className="py-24 bg-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white mb-12 text-center animate-fade-in">
              Professional Service & Editorial Roles
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in">
                <h3 className="text-2xl font-merriweather font-bold text-lime mb-6">Leadership</h3>
                <ul className="space-y-4 text-white/90 font-inter">
                  <li>• President, International Study Association on Teachers and Teaching</li>
                  <li>• Founding Director, CITE</li>
                  <li>• Series Editor, Advances in Research on Teaching</li>
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-2xl font-merriweather font-bold text-lime mb-6">Editorial Contributions</h3>
                <ul className="space-y-4 text-white/90 font-inter">
                  <li>• Journal of Teacher Education – Co-Editor-in-Chief</li>
                  <li>• Teachers and Teaching – Executive Editor</li>
                  <li>• American Educational Research Journal – Editorial Board</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Closing Quote & CTA - White Background */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <blockquote className="mb-12">
              <p className="text-2xl md:text-3xl font-merriweather italic text-sage-dark mb-6 leading-relaxed">
                "Teaching and research are stories we live by — they sustain who we are and who we may yet become."
              </p>
              <footer className="text-lime text-xl font-inter font-semibold">— Dr. Cheryl J. Craig</footer>
            </blockquote>

            <Button 
              asChild
              size="lg"
              className="bg-lime text-sage-dark hover:bg-lime-bright rounded-full px-10 py-7 text-lg font-semibold transition-all hover:shadow-[0_0_30px_rgba(201,168,75,0.4)]"
            >
              <Link to="/journal-articles">View Publications →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
