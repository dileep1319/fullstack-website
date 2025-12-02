import { Link } from "react-router-dom";
import { Mail, Linkedin, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-sage-dark border-t border-lime/10">
      <div className="container mx-auto px-6 lg:px-12 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 mb-6">
            <Link to="/" className="text-white/70 hover:text-lime transition-colors relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/about" className="text-white/70 hover:text-lime transition-colors relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/research" className="text-white/70 hover:text-lime transition-colors relative group">
              Research
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/research/publications" className="text-white/70 hover:text-lime transition-colors relative group">
              Publications
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/contact" className="text-white/70 hover:text-lime transition-colors relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Dr. Cheryl J. Craig — All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
