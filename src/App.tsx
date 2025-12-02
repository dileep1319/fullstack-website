import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Research from "./pages/Research";
import ResearchAreas from "./pages/ResearchAreas";
import JournalArticles from "./pages/JournalArticles";
import BooksAuthored from "./pages/BooksAuthored";
import BooksEdited from "./pages/BooksEdited";
import BookChapters from "./pages/BookChapters";
import ConferencePapers from "./pages/ConferencePapers";
import Collaborations from "./pages/Collaborations";
import MajorCareerAwards from "./pages/MajorCareerAwards";
import StudentAwards from "./pages/StudentAwards";
import HonorsRecognitions from "./pages/HonorsRecognitions";
import KeynoteAddresses from "./pages/KeynoteAddresses";
import InvitedLectures from "./pages/InvitedLectures";
import ConferencePresentations from "./pages/ConferencePresentations";
import CITE from "./pages/CITE";
import NewsPress from "./pages/NewsPress";
import DigitalStories from "./pages/DigitalStories";
import Mentorship from "./pages/Mentorship";
import StudentSupervision from "./pages/StudentSupervision";
import LeadershipService from "./pages/LeadershipService";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/research" element={<Research />} />
          <Route path="/research/areas" element={<ResearchAreas />} />
          <Route path="/research/journal-articles" element={<JournalArticles />} />
          <Route path="/research/publications/journals" element={<JournalArticles />} />
          <Route path="/research/books-authored" element={<BooksAuthored />} />
          <Route path="/research/books-edited" element={<BooksEdited />} />
          <Route path="/research/book-chapters" element={<BookChapters />} />
          <Route path="/research/conference-papers" element={<ConferencePapers />} />
          <Route path="/research/collaborations" element={<Collaborations />} />
          <Route path="/awards/major" element={<MajorCareerAwards />} />
          <Route path="/awards/student" element={<StudentAwards />} />
          <Route path="/awards/honors" element={<HonorsRecognitions />} />
          <Route path="/speaking/keynotes" element={<KeynoteAddresses />} />
          <Route path="/speaking/lectures" element={<InvitedLectures />} />
          <Route path="/speaking/conferences" element={<ConferencePresentations />} />
          <Route path="/media/cite" element={<CITE />} />
          <Route path="/media/news" element={<NewsPress />} />
          <Route path="/media/digital-stories" element={<DigitalStories />} />
          <Route path="/mentorship" element={<Mentorship />} />
          <Route path="/mentorship/students" element={<StudentSupervision />} />
          <Route path="/mentorship/leadership" element={<LeadershipService />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
