import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const researchLinks = [
    { name: "Overview", path: "/research" },
    { name: "Research Areas", path: "/research/areas" },
    { name: "Journal Articles", path: "/research/journal-articles" },
    { name: "Books Authored", path: "/research/books-authored" },
    { name: "Books Edited", path: "/research/books-edited" },
    { name: "Book Chapters", path: "/research/book-chapters" },
    { name: "Conference Papers", path: "/research/conference-papers" },
    { name: "Collaborations", path: "/research/collaborations" },
  ];

  const awardsLinks = [
    { name: "Major Career Awards", path: "/awards/major" },
    { name: "Student Awards", path: "/awards/student" },
    { name: "Honors & Recognition", path: "/awards/honors" },
  ];

  const speakingLinks = [
    { name: "Keynote Addresses", path: "/speaking/keynotes" },
    { name: "Invited Lectures", path: "/speaking/lectures" },
    { name: "Conference Presentations", path: "/speaking/conferences" },
  ];

  const mediaLinks = [
    { name: "CITE – Collaborative for Innovation in Teacher Education", path: "/media/cite" },
    { name: "News & Press", path: "/media/news" },
    { name: "Digital Stories & Video Features", path: "/media/digital-stories" },
  ];

  const mentorshipLinks = [
    { name: "Overview", path: "/mentorship" },
    { name: "Student Supervision", path: "/mentorship/students" },
    { name: "Leadership & Service", path: "/mentorship/leadership" },
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-sage-dark/95 backdrop-blur-md rounded-full border border-white/10 shadow-card px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-lime/20 flex items-center justify-center group-hover:bg-lime/30 transition-colors">
                <GraduationCap className="w-6 h-6 text-lime" />
              </div>
              <span className="text-lg font-semibold text-white hidden lg:block">Dr. Cheryl J. Craig</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors rounded-full",
                  location.pathname === "/"
                    ? "text-white bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                Home
              </Link>
              
              <Link
                to="/about"
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors rounded-full",
                  isActive("/about")
                    ? "text-white bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                About
              </Link>

              <NavigationMenu className="relative">
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className={cn(
                      "bg-transparent text-sm font-medium",
                      isActive("/research") ? "text-white" : "text-white/70"
                    )}>
                      Research
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-1 p-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        {researchLinks.map((link) => (
                          <li key={link.path}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={link.path}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-sage-light hover:text-sage-dark"
                              >
                                <div className="text-sm font-medium leading-none">{link.name}</div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className={cn(
                      "bg-transparent text-sm font-medium",
                      isActive("/awards/major") || isActive("/awards/student") || isActive("/awards/honors") ? "text-white" : "text-white/70"
                    )}>
                      Awards
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[300px] gap-1 p-2">
                        {awardsLinks.map((link) => (
                          <li key={link.path}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={link.path}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-sage-light hover:text-sage-dark"
                              >
                                <div className="text-sm font-medium leading-none">{link.name}</div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className={cn(
                      "bg-transparent text-sm font-medium",
                      isActive("/speaking/keynotes") || isActive("/speaking/lectures") || isActive("/speaking/conferences") ? "text-white" : "text-white/70"
                    )}>
                      Speaking
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[300px] gap-1 p-2">
                        {speakingLinks.map((link) => (
                          <li key={link.path}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={link.path}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-sage-light hover:text-sage-dark"
                              >
                                <div className="text-sm font-medium leading-none">{link.name}</div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className={cn(
                      "bg-transparent text-sm font-medium",
                      isActive("/media/cite") || isActive("/media/news") || isActive("/media/digital-stories") ? "text-white" : "text-white/70"
                    )}>
                      Media & Features
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-1 p-2">
                        {mediaLinks.map((link) => (
                          <li key={link.path}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={link.path}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-sage-light hover:text-sage-dark"
                              >
                                <div className="text-sm font-medium leading-none">{link.name}</div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className={cn(
                      "bg-transparent text-sm font-medium",
                      isActive("/mentorship") ? "text-white" : "text-white/70"
                    )}>
                      Mentorship
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="!left-auto !right-0">
                      <ul className="grid w-[300px] gap-1 p-2">
                        {mentorshipLinks.map((link) => (
                          <li key={link.path}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={link.path}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-sage-light hover:text-sage-dark"
                              >
                                <div className="text-sm font-medium leading-none">{link.name}</div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link
                to="/contact"
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors rounded-full",
                  isActive("/contact")
                    ? "text-white bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                Contact
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 bg-sage-dark/95 backdrop-blur-md rounded-3xl border border-white/10 shadow-card p-6 animate-fade-in">
            <div className="flex flex-col gap-2">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Home</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">About</Link>
              <Link to="/research" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Research</Link>
              <Link to="/awards/major" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Awards</Link>
              <Link to="/speaking/keynotes" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Speaking</Link>
              <Link to="/media/cite" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Media & Features</Link>
              <Link to="/mentorship" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Mentorship</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-white/90 hover:text-white font-medium py-2">Contact</Link>
              <Button asChild className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold rounded-full mt-4">
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Get in Touch</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
