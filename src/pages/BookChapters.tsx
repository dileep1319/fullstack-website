import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText, BookOpen, ArrowDown, BookMarked, ChevronDown, ChevronUp } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const BookChapters = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [showAllHandbooks, setShowAllHandbooks] = useState(false);
  const [expandedPeriods, setExpandedPeriods] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  
  const togglePeriod = (period: string) => {
    setExpandedPeriods((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(period)) {
        newSet.delete(period);
      } else {
        newSet.add(period);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    // Small delay to ensure refs are set after render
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
  }, [showAllHandbooks, expandedPeriods]);

  const scrollToChapters = () => {
    document.getElementById('handbook-chapters')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handbookChapters = [
    {
      year: "2023",
      title: "The intersection where excessive entitlement and the best-loved self meet: Stories of experience",
      citation: "Craig, C. J. (2023). The intersection where excessive entitlement and the best-loved self meet: Stories of experience. In C. J. Craig, J. Mena, & R. G. Kane (Eds.), Studying Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 44, pp. 231–242). Emerald Publishing Limited.",
      description: "Explores the complex relationship between teacher entitlement and authentic professional identity through narrative inquiry.",
    },
    {
      year: "2023",
      title: "Experience leads the way: What makes narrative inquiry critical",
      citation: "Parker, D. C., & Craig, C. J. (2023). Experience leads the way: What makes narrative inquiry critical. In C. J. Craig, J. Mena, & R. G. Kane (Eds.), Studying Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 44, pp. 91–109). Emerald Publishing Limited.",
      description: "Examines how narrative inquiry serves as a critical methodology for understanding educational practice and teacher development.",
    },
    {
      year: "2023",
      title: "Multinational policy analyses: Third time around",
      citation: "Flores, M. A., Parker, D. C., Marcondes, M. I., & Craig, C. J. (2023). Multinational policy analyses: Third time around. In C. J. Craig, J. Mena, & R. G. Kane (Eds.), Teaching and Teacher Education in International Contexts: ISATT's 40th Anniversary Yearbook (Vol. 42, pp. 273–287). Emerald Publishing Limited.",
      description: "A comparative analysis of educational policies across multiple nations, building on previous collaborative research.",
    },
    {
      year: "2023",
      title: "Digital and musical faces of a generative narrative inquiry: Restorying the wounded healer story",
      citation: "Lee, H., Park, E., Rios, A., Li, J., & Craig, C. J. (2023). Digital and musical faces of a generative narrative inquiry: Restorying the wounded healer story. In C. J. Craig, J. Mena, & R. G. Kane (Eds.), Studying Teaching and Teacher Education: ISATT 40th Anniversary Yearbook (pp. 127–147). Emerald Publishing Limited.",
      description: "U.K. Literati Society of Excellence Award for inventive use of research tools. Explores innovative methodologies in narrative inquiry using digital and musical approaches.",
      award: "U.K. Literati Society of Excellence Award",
    },
    {
      year: "2023",
      title: "Challenges to lived curriculum making: 1990–2020",
      citation: "Craig, C. J. (2023). Challenges to lived curriculum making: 1990–2020. In R. J. Tierney, F. Rizvi, & Kadriye Ercikan (Eds.) International Encyclopedia of Education (4th) (pp. 339-349). Elsevier Ltd.",
      description: "Examines the evolution and challenges of curriculum making over three decades of educational research and practice.",
    },
    {
      year: "2022",
      title: "Historical and contemporary impact of Joseph J. Schwab",
      citation: "Craig, C. J. (2022). Historical and contemporary impact of Joseph J. Schwab. In Oxford Research Encyclopedia of Education. Oxford University Press.",
      description: "A comprehensive examination of Joseph J. Schwab's lasting influence on curriculum theory and educational practice.",
    },
    {
      year: "2022",
      title: "Cases of four international reforming contexts: Prelude to the pandemic and beyond",
      citation: "Craig, C. J., Flores, M., Marcondes, M. & Ciuffetelli Parker, D. (2022). Cases of four international reforming contexts: Prelude to the pandemic and beyond. In M. Ian (Ed.). The Palgrave Handbook of Teacher Education Research. Palgrave-Macmillan.",
      description: "An international comparative study of educational reform contexts before and during the COVID-19 pandemic.",
    },
    {
      year: "2020",
      title: "The theoretical roots of self-study research",
      citation: "Craig, C. J. & Curtis, G. (2020). The theoretical roots of self-study research. In J. Kitchen (Eds.). 2nd International Handbook of Self-Study of Teaching and Teacher Education. Springer Publications.",
      description: "Traces the foundational theoretical frameworks that underpin self-study research methodologies in teacher education.",
    },
    {
      year: "2017",
      title: "Attracting, preparing and retaining teachers in high need areas: A science as inquiry model of teacher education",
      citation: "Craig, C. J., Evans, P., Bott, S., Stokes, D., & Abrol, B. (2017). Attracting, preparing and retaining teachers in high need areas: A science as inquiry model of teacher education. In M. Peters, B. Cowie & I. Menter (Eds.) A Companion to Teacher Education (pp. 455-470). Springer Publications.",
      description: "Presents the teachHOUSTON model for preparing STEM teachers in high-need urban school contexts.",
      note: "teachHOUSTON",
    },
    {
      year: "2017",
      title: "Learning the contents of teaching in teacher education",
      citation: "Craig, C. J. (2017). Learning the contents of teaching in teacher education. In J. Clandinin & J. Husu (Eds.), The SAGE Handbook of Research on Teacher Education (pp. 627-632). SAGE Publications Ltd.",
      description: "Explores how teacher candidates learn the essential knowledge and practices of teaching within teacher education programs.",
    },
    {
      year: "2016",
      title: "Structure of teacher education",
      citation: "Craig, C. J. (2016). Structure of teacher education. In J. Loughran & M. L. Hamilton (Eds.) International handbook of teacher education (pp. 69-135). Springer Publications.",
      description: "A comprehensive analysis of the organizational and structural dimensions of teacher education programs internationally.",
    },
    {
      year: "2010",
      title: "Teacher as curriculum maker",
      citation: "Craig, C. J. (2010). Teacher as curriculum maker. In C. Kridel (Ed.), The encyclopedia of curriculum studies. Sage Publications.",
      description: "Based on Craig's fourth most cited publication. Establishes the paradigm of teachers as active curriculum creators rather than passive implementers.",
      note: "Based on fourth most cited publication",
    },
    {
      year: "2010",
      title: "Reflective practice in the professions: Teaching",
      citation: "Craig, C. J. (2010). Reflective practice in the professions: Teaching. In N. Lyons (Ed.) Handbook of reflection and reflective practice: Mapping a way of knowing for professional reflective inquiry (pp. 189-214). Springer Publishing.",
      description: "Examines how reflective practice shapes professional development and knowledge construction in teaching.",
    },
    {
      year: "2010",
      title: "Within K-12 schools for school reform: What does it take?",
      citation: "Kelley, M., Gray, P., Reid, D., & Craig, C. J. (2010). Within K-12 schools for school reform: What does it take? In N. Lyons (Ed.) Handbook of reflection and reflective practice: Mapping a way of knowing for professional reflective inquiry (pp. 273-298). Springer Publishing.",
      description: "First handbook chapter ever authored by teachers—Portfolio Group members. Explores the conditions necessary for meaningful school reform from teachers' perspectives.",
      note: "First handbook chapter ever authored by teachers—Portfolio Group members",
    },
    {
      year: "2008",
      title: "Teacher research and teacher as researcher",
      citation: "Craig, C. J. (2008). Teacher research and teacher as researcher (Volume 1, Chapter 44). In L. Saha & G. Dworkin (Eds.) International Handbook of Teachers and Teaching (pp. 61-70). Springer Publishing.",
      description: "Examines the role of teacher research and the positioning of teachers as knowledge creators in educational practice.",
    },
    {
      year: "2008",
      title: "Cultivating the image of teachers as curriculum makers",
      citation: "Craig, C. J., & Ross, V. (2008). Cultivating the image of teachers as curriculum makers. (Chapter 14). In F. Michael Connelly (Ed.) Handbook of curriculum and instruction. Sage Publications.",
      description: "Fourth most cited publication. Advances the conceptualization of teachers as active curriculum developers and knowledge creators.",
      note: "Fourth most cited publication",
    },
    {
      year: "2006",
      title: "Relational reverberations: Shaping and reshaping narrative inquiries in the midst of storied lives and contexts",
      citation: "Craig, C. J., & Huber, J. (2006). Relational reverberations: Shaping and reshaping narrative inquiries in the midst of storied lives and contexts. In D. Jean Clandinin (Ed.) Handbook of narrative inquiry: Mapping a Methodology (pp. 251-262). Sage Publications.",
      description: "Fifth most cited publication. Explores the relational dimensions of narrative inquiry and how stories intersect within educational contexts.",
      note: "Fifth most cited publication",
    },
    {
      year: "2002",
      title: "Teaching as a profession: Two variations on a theme",
      citation: "Craig, C. J. & Pembrook, R. G. (2002). Teaching as a profession: Two variations on a theme. In R. Colwell & C. Richardson (Eds.) The new handbook of research on music teaching and learning (pp. 786-817). Oxford University Press.",
      description: "Examines teaching as a profession through comparative analysis, contributing to understanding of professional identity in education.",
    },
  ];

  const bookChaptersByPeriod = [
    {
      period: "2020–Present",
      description: "Most recent contributions reflecting leadership in narrative inquiry, teacher education, and global collaboration.",
      chapters: [
        {
          year: "in press",
          title: "Inquiring into narrative: Narrative inquiry",
          citation: "Craig, C. J. (in press). Inquiring into narrative: Narrative inquiry. In B. Irby, P. Slattery, N. Abdelrahman, M. Etchells & J. Donop (Eds) Framing research: Philosophies, theories, concepts and approaches in education. Information Age Publishing.",
          book: "Framing research: Philosophies, theories, concepts and approaches in education",
          editors: "B. Irby, P. Slattery, N. Abdelrahman, M. Etchells & J. Donop",
          publisher: "Information Age Publishing",
        },
        {
          year: "in press",
          title: "The Chicago connection: Dewey, Addams, Schwab & Jackson",
          citation: "Craig, C. J., Kelley, M., & Curtis, G. A. (in press). The Chicago connection: Dewey, Addams, Schwab & Jackson. In Craig, C. J., Norton Silk, M., & Ali, S. (Eds) Narrative inquiries into becoming a teacher: Historical to contemporary perspectives. Emerald Publishing.",
          authors: "Craig, C. J., Kelley, M., & Curtis, G. A.",
          book: "Narrative inquiries into becoming a teacher: Historical to contemporary perspectives",
          editors: "Craig, C. J., Norton Silk, M., & Ali, S.",
          publisher: "Emerald Publishing",
        },
        {
          year: "2024",
          title: "Looking back, Moving forward",
          citation: "Craig, C. J. (2024). Looking back, Moving forward. In S. Xu, Y. Liu, Zhang, Z., & M. Connelly (Eds.) West-East reciprocal learning in teacher education. Palgrave Macmillan.",
          book: "West-East reciprocal learning in teacher education",
          editors: "S. Xu, Y. Liu, Zhang, Z., & M. Connelly",
          publisher: "Palgrave Macmillan",
        },
        {
          year: "2024",
          title: "Looking back to look forward",
          citation: "Craig, C. J. (2024). Looking back to look forward. In T. Ratnam & C. J. Craig (Eds.) After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming. Emerald Publishing.",
          book: "After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming",
          editors: "T. Ratnam & C. J. Craig",
          publisher: "Emerald Publishing",
        },
        {
          year: "2024",
          title: "When not getting your due is your due: Excessive entitlement at work",
          citation: "Craig, C. J. (2024). When not getting your due is your due: Excessive entitlement at work. In T. Ratnam & C. J. Craig (Eds.) After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming. Emerald Publishing.",
          book: "After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming",
          editors: "T. Ratnam & C. J. Craig",
          publisher: "Emerald Publishing",
        },
        {
          year: "2024",
          title: "The music of narrative inquiry: Characterizing, representing, and learning from experiences of experiences",
          citation: "Craig, C. J. (2024). The music of narrative inquiry: Characterizing, representing, and learning from experiences of experiences. In T. B. Schei, K. Holdhus, & A. Ehrlich (Eds.) Methodological musings: Thinking with narrative inquiry in music education research. Springer.",
          book: "Methodological musings: Thinking with narrative inquiry in music education research",
          editors: "T. B. Schei, K. Holdhus, & A. Ehrlich",
          publisher: "Springer",
        },
        {
          year: "2024",
          title: "From Bordeaux to Bari and beyond: ISATT's past, present, and future",
          citation: "Craig, C. J. (2024). From Bordeaux to Bari and beyond: ISATT's past, present, and future. In M. Kogourt-Diaz & C. Deyrich (Eds.). Inclusive educational ethics: Facing the facts. Brill Publishing.",
          book: "Inclusive educational ethics: Facing the facts",
          editors: "M. Kogourt-Diaz & C. Deyrich",
          publisher: "Brill Publishing",
        },
        {
          year: "2024",
          title: "Cover commentary",
          citation: "Craig, C. J. (2024). Cover commentary. In M. Tatto (Author). Empowering teachers for equitable and sustainable education. Routledge.",
          book: "Empowering teachers for equitable and sustainable education",
          editors: "M. Tatto",
          publisher: "Routledge",
        },
        {
          year: "2024",
          title: "Foreword",
          citation: "Craig, C. J. (2024). Foreword. In Deborah L. Morowski & L. Burlbaw (Eds). People, policies, and practices in curriculum history. Information Age Publishing.",
          book: "People, policies, and practices in curriculum history",
          editors: "Deborah L. Morowski & L. Burlbaw",
          publisher: "Information Age Publishing",
        },
        {
          year: "2024",
          title: "Annals, chronicles, and narratives of collaborative professional growth: an examination of a longstanding knowledge community",
          citation: "Kelley, M., Curtis, G. A., & Craig, C. J. (2024). Annals, chronicles, and narratives of collaborative professional growth: an examination of a longstanding knowledge community. In Exploring Meaningful and Sustainable Intentional Learning Communities for P-20 Educators (pp. 27-49). IGI Global.",
          authors: "Kelley, M., Curtis, G. A., & Craig, C. J.",
          book: "Exploring Meaningful and Sustainable Intentional Learning Communities for P-20 Educators",
          publisher: "IGI Global",
        },
        {
          year: "2023",
          title: "Foreword. Drawn to the flame: Teachers' stories of burnout",
          citation: "Craig, C. J. (2023). Foreword. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
          book: "Drawn to the flame: Teachers' stories of burnout",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Afterword. Drawn to the flame: Teachers' stories of burnout",
          citation: "Craig, C. J. (2023). Afterword. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
          book: "Drawn to the flame: Teachers' stories of burnout",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Back cover comment",
          citation: "Craig, C. J. (2023). Back cover comment. In W. Null (author). Curriculum: From theory to practice (3rd edition). Roman & Littlefield.",
          book: "Curriculum: From theory to practice (3rd edition)",
          editors: "W. Null",
          publisher: "Roman & Littlefield",
        },
        {
          year: "2023",
          title: "A narrative inquiry investigating teacher burnout at a Bronx New York Middle School in 2020",
          citation: "Scaramuzzo, P., Calabrese, J. E., & Craig, C. J. (2023). A narrative inquiry investigating teacher burnout at a Bronx New York Middle School in 2020. In Drawn to the flame: Teachers' stories of burnout. (Vol. 45, pp. 27-46). Emerald Publishing Limited.",
          authors: "Scaramuzzo, P., Calabrese, J. E., & Craig, C. J.",
          book: "Drawn to the flame: Teachers' stories of burnout (Vol. 45)",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "The burning out of teachers and administrators in public education",
          citation: "Singer, E. A., Etchells, M. J., & Craig, C. J. (2023). The burning out of teachers and administrators in public education. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
          authors: "Singer, E. A., Etchells, M. J., & Craig, C. J.",
          book: "Drawn to the flame: Teachers' stories of burnout",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Final thoughts",
          citation: "Singer, E. A., Etchells, M. J., & Craig, C. J. (2023). Final thoughts. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
          authors: "Singer, E. A., Etchells, M. J., & Craig, C. J.",
          book: "Drawn to the flame: Teachers' stories of burnout",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Tribute to Freema Elbaz-Luwisch",
          citation: "Craig, C. J. (2023). Tribute to Freema Elbaz-Luwisch. In Approaches to Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 43, pp. 11-13). Emerald Publishing Limited.",
          book: "Approaches to Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 43)",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Tribute to Penny Haworth",
          citation: "Kane, R. G., & Craig, C. J. (2023). Tribute to Penny Haworth. In C. Craig, J, Mena & R. Kane (Eds.), Teacher Education in the Wake of Covid-19 (Vol. 41, pp. 55-57). Emerald Publishing Limited.",
          authors: "Kane, R. G., & Craig, C. J.",
          book: "Teacher Education in the Wake of Covid-19 (Vol. 41)",
          editors: "C. Craig, J, Mena & R. Kane",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Tribute to Xiaohong Yang",
          citation: "Li, J., & Craig, C. J. (2023). Tribute to Xiaohong Yang. In C. Craig, J, Mena & R. Kane (Eds.), Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook (pp. 71-72). Emerald Publishing Limited.",
          authors: "Li, J., & Craig, C. J.",
          book: "Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook",
          editors: "C. Craig, J, Mena & R. Kane",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Tribute to Jean Clandinin",
          citation: "Pinnegar, E., & Craig, C. J. (2023). Tribute to Jean Clandinin. In Teaching and Teacher Education in International Contexts: ISATT 40th Anniversary Yearbook (pp. 7-9). Emerald Publishing Limited.",
          authors: "Pinnegar, E., & Craig, C. J.",
          book: "Teaching and Teacher Education in International Contexts: ISATT 40th Anniversary Yearbook",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Tribute to Miriam Ben-Peretz",
          citation: "Craig, C. J., & Flores, M. A. (2023). Tribute to Miriam Ben-Peretz. In C. Craig, J, Mena & R. Kane (Eds.), Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook (pp. 39-41). Emerald Publishing Limited.",
          authors: "Craig, C. J., & Flores, M. A.",
          book: "Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook",
          editors: "C. Craig, J, Mena & R. Kane",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2022",
          title: "Introduction",
          citation: "Orland-Barak, L., Flores, M., Guberman, A. & Craig, C. J. (2022). Introduction. In L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig (Eds.), A Life of Optimism: Selected Works of Miriam Ben-Peretz, Brill.",
          authors: "Orland-Barak, L., Flores, M., Guberman, A. & Craig, C. J.",
          book: "A Life of Optimism: Selected Works of Miriam Ben-Peretz",
          editors: "L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig",
          publisher: "Brill",
        },
        {
          year: "2022",
          title: "Eros and education. Miriam Ben-Peretz's Favorite Work",
          citation: "Craig, C. J. (2022). Eros and education. Miriam Ben-Peretz's Favorite Work. In L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig (Eds.), A Life of Optimism: Selected Works of Miriam Ben-Peretz. Brill.",
          book: "A Life of Optimism: Selected Works of Miriam Ben-Peretz",
          editors: "L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig",
          publisher: "Brill",
        },
        {
          year: "2022",
          title: "Foreword",
          citation: "Craig, C. J. (2022). Foreword. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education. Palgrave-Macmillan.",
          book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
          editors: "C. Craig, D. McDonald & G. Curtis",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "Tracing the roots of the best-loved self",
          citation: "Craig, C. J. (2022). Tracing the roots of the best-loved self. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 9-29). Palgrave-Macmillan.",
          book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
          editors: "C. Craig, D. McDonald & G. Curtis",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "Vignettes of the best loved self",
          citation: "Kelley, M., Curtis, G. & Craig, C. J. (2022). Vignettes of the best loved self. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 123-144). Palgrave-Macmillan.",
          authors: "Kelley, M., Curtis, G. & Craig, C. J.",
          book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
          editors: "C. Craig, D. McDonald & G. Curtis",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "Unleashing the best-loved self: Autobiographical narratives of experience in higher education",
          citation: "Monroy, M., Norton, M. & Craig, C. J. (2022). Unleashing the best-loved self: Autobiographical narratives of experience in higher education. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 171-193). Palgrave-Macmillan.",
          authors: "Monroy, M., Norton, M. & Craig, C. J.",
          book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
          editors: "C. Craig, D. McDonald & G. Curtis",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "The best-loved self: Where to from here?",
          citation: "Craig, C. J. (2022). The best-loved self: Where to from here? In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 333-342). Palgrave-Macmillan.",
          book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
          editors: "C. Craig, D. McDonald & G. Curtis",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "Cover endorsement",
          citation: "Craig, C. J. (2022). Cover endorsement. In Civic Engagement of Asian American Student Leaders by Glenda L. Wui & Cameron S. White. (Publisher)",
          book: "Civic Engagement of Asian American Student Leaders",
          editors: "Glenda L. Wui & Cameron S. White",
        },
        {
          year: "2022",
          title: "Cover endorsement",
          citation: "Craig, C. J. (2022). Cover endorsement. In B. Eng (Ed.). Crossing cultures, crossing identities: Personal narratives of teacher knowledge. Palgrave-Macmillan.",
          book: "Crossing cultures, crossing identities: Personal narratives of teacher knowledge",
          editors: "B. Eng",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "Afterword",
          citation: "Craig, C. J. (2022). Afterword. In Edward Howe (Ed.). Teacher Acculturation: Stories of pathways to teaching. Google Books.",
          book: "Teacher Acculturation: Stories of pathways to teaching",
          editors: "Edward Howe",
          publisher: "Google Books",
        },
        {
          year: "2022",
          title: "Cases of four international reforming contexts: Prelude to the pandemic and beyond",
          citation: "Craig, C. J., Flores, M., Marcondes, M. & Ciuffetelli Parker, D. (2022). Cases of four international reforming contexts: Prelude to the pandemic and beyond. In M. Ian (Ed.). The Palgrave Handbook of Teacher Education Research. Palgrave-Macmillan.",
          authors: "Craig, C. J., Flores, M., Marcondes, M. & Ciuffetelli Parker, D.",
          book: "The Palgrave Handbook of Teacher Education Research",
          editors: "M. Ian",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2022",
          title: "Historical and contemporary impact of Joseph J. Schwab",
          citation: "Craig, C. J. (2022). Historical and contemporary impact of Joseph J. Schwab. In Oxford Research Encyclopedia of Education. Oxford University Press.",
          book: "Oxford Research Encyclopedia of Education",
          publisher: "Oxford University Press",
        },
        {
          year: "2023",
          title: "Challenges to lived curriculum making: 1990–2020",
          citation: "Craig, C. J. (2023). Challenges to lived curriculum making: 1990–2020. In R. J. Tierney, F. Rizvi, & Kadriye Ercikan (Eds.) International Encyclopedia of Education (4th) (pp. 339-349). Elsevier Ltd.",
          book: "International Encyclopedia of Education (4th)",
          editors: "R. J. Tierney, F. Rizvi, & Kadriye Ercikan",
          publisher: "Elsevier Ltd",
        },
        {
          year: "2023",
          title: "The intersection where excessive entitlement and the best-loved self meet: Stories of experience",
          citation: "Craig, C. J. (2023). The intersection where excessive entitlement and the best-loved self meet: Stories of experience. In C. J. Craig, J. Mena, & R. G. Kane (Eds.) Studying Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 44, pp. 231-242). Emerald Publishing Limited.",
          book: "Studying Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 44)",
          editors: "C. J. Craig, J. Mena, & R. G. Kane",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Experience leads the way: What makes narrative inquiry critical",
          citation: "Parker, D. C., & Craig, C. J. (2023). Experience leads the way: What makes narrative inquiry critical. In C. J. Craig, J. Mena, & R. G. Kane (Eds.) Studying Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 44, pp. 91-109). Emerald Publishing Limited.",
          authors: "Parker, D. C., & Craig, C. J.",
          book: "Studying Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 44)",
          editors: "C. J. Craig, J. Mena, & R. G. Kane",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Multinational policy analyses: Third time around",
          citation: "Flores, M. A., Parker, D. C., Marcondes, M. I., & Craig, C. J. (2023). Multinational policy analyses: Third time around. In C. J. Craig, J. Mena, & R. G. Kane (Eds.) Teaching and Teacher Education in International Contexts: ISATT's 40th Anniversary Yearbook (Vol. 42, pp. 273-287). Emerald Publishing Limited.",
          authors: "Flores, M. A., Parker, D. C., Marcondes, M. I., & Craig, C. J.",
          book: "Teaching and Teacher Education in International Contexts: ISATT's 40th Anniversary Yearbook (Vol. 42)",
          editors: "C. J. Craig, J. Mena, & R. G. Kane",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2023",
          title: "Digital and musical faces of a generative narrative inquiry: Restorying the wounded healer story",
          citation: "Lee, H., Park, E., Rios, A., Li, J., & Craig, C. J. (2023). Digital and musical faces of a generative narrative inquiry: Restorying the wounded healer story. In C. J. Craig, J. Mena, & R. G. Kane (Eds.) Studying Teaching and Teacher Education: ISATT 40th Anniversary Yearbook (pp. 127-147). Emerald Publishing Limited. (U.K. Literati Society of Excellence Award for inventive use of research tools)",
          authors: "Lee, H., Park, E., Rios, A., Li, J., & Craig, C. J.",
          book: "Studying Teaching and Teacher Education: ISATT 40th Anniversary Yearbook",
          editors: "C. J. Craig, J. Mena, & R. G. Kane",
          publisher: "Emerald Publishing Limited",
          note: "U.K. Literati Society of Excellence Award for inventive use of research tools",
        },
        {
          year: "2020",
          title: "The theoretical roots of self-study research",
          citation: "Craig, C. J. & Curtis, G. (2020). The theoretical roots of self-study research. In J. Kitchen (Eds.). 2nd International Handbook of Self-Study of Teaching and Teacher Education. Springer Publications.",
          authors: "Craig, C. J. & Curtis, G.",
          book: "2nd International Handbook of Self-Study of Teaching and Teacher Education",
          editors: "J. Kitchen",
          publisher: "Springer Publications",
        },
        {
          year: "2021",
          title: "Community, identity, and change: An inquiry into professional development partnerships for literacy education in urban contexts",
          citation: "Craig, C. J. & Auzenne-Curl, C. T. (2021). Community, identity, and change: An inquiry into professional development partnerships for literacy education in urban contexts. In C. Auzenne-Curl and C. Craig (Eds.), Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37, pp. 1-18). Emerald Publishing Limited.",
          authors: "Craig, C. J. & Auzenne-Curl, C. T.",
          book: "Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37)",
          editors: "C. Auzenne-Curl and C. Craig",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2021",
          title: "Research Across Four Pandemics: The End Is a Beginning",
          citation: "Auzenne-Curl, C. T. & Craig, C. J. (2021), Research Across Four Pandemics: The End Is a Beginning. In C. Auzenne-Curl and C. Craig (Eds.), Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37, pp. 245-251). Emerald Publishing Limited.",
          authors: "Auzenne-Curl, C. T. & Craig, C. J.",
          book: "Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37)",
          editors: "C. Auzenne-Curl and C. Craig",
          publisher: "Emerald Publishing Limited",
        },
        {
          year: "2021",
          title: "Introduction: The idea of excessive teacher entitlement: Breaking new ground",
          citation: "Ratnam, T. & Craig, C. J. (2021). Introduction: The idea of excessive teacher entitlement: Breaking new ground. In T. Ratnam & C. Craig (Eds). Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series) (pp. 1-13). Emerald Publishing.",
          authors: "Ratnam, T. & Craig, C. J.",
          book: "Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series)",
          editors: "T. Ratnam & C. Craig",
          publisher: "Emerald Publishing",
        },
        {
          year: "2021",
          title: "Back in the middle (again): Working in the midst of professors and graduate students",
          citation: "Craig, C. J. (2021). Back in the middle (again): Working in the midst of professors and graduate students, In T. Ratnam & C. Craig (Eds). Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series) (pp. 165-178). Emerald Publishing.",
          book: "Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series)",
          editors: "T. Ratnam & C. Craig",
          publisher: "Emerald Publishing",
        },
        {
          year: "2021",
          title: "Foreword",
          citation: "Craig, C. J. (2021). Foreword. In C. Karaman & S. Edling (Eds). International perspectives on professional learning and identities in teaching: Narratives of successful teachers. Routledge.",
          book: "International perspectives on professional learning and identities in teaching: Narratives of successful teachers",
          editors: "C. Karaman & S. Edling",
          publisher: "Routledge",
        },
        {
          year: "2021",
          title: "Generative mentorship: Exemplars from a STEM teacher preparation program",
          citation: "Evans, P., Craig, C. J., & Manuel, M. (2021). Generative mentorship: Exemplars from a STEM teacher preparation program. In Mena, J. & Clarke, T. (Eds.), Teacher induction and mentoring: Supporting beginning teachers entering the profession (pp. 135-171). Brill Publishing.",
          authors: "Evans, P., Craig, C. J., & Manuel, M.",
          book: "Teacher induction and mentoring: Supporting beginning teachers entering the profession",
          editors: "Mena, J. & Clarke, T.",
          publisher: "Brill Publishing",
        },
        {
          year: "2021",
          title: "Overview of the teachHOUSTON Program",
          citation: "Evans, P., Craig, C. J., Stokes, D. & Morgan, J. (2021). Overview of the teachHOUSTON Program. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 7–26). Emerald Publications.",
          authors: "Evans, P., Craig, C. J., Stokes, D. & Morgan, J.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publications",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "Collaboration between a physics professor and a physics teacher/teacher educator",
          citation: "Stokes, D., Evans, P., & Craig, C. J. (2021). Collaboration between a physics professor and a physics teacher/teacher educator. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 27–40). Emerald Publishing Limited.",
          authors: "Stokes, D., Evans, P., & Craig, C. J.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publishing Limited",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "A narrative inquiry into teaching physics as inquiry: One teacher's journey",
          citation: "Evans, P., Stokes, D., & Craig, C. J. (2021). A narrative inquiry into teaching physics as inquiry: One teacher's journey. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 41–64). Emerald Publishing Limited.",
          authors: "Evans, P., Stokes, D., & Craig, C. J.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publishing Limited",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "Examining the impact for informal experiences on preservice teachers' self-efficacy",
          citation: "Evans, P., McAlister-Shields, L., Manuel, M., Craig, C. J., Stokes, D. & Nguyen, H. (2021). Examining the impact for informal experiences on preservice teachers' self-efficacy. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 85-108). Emerald Publications.",
          authors: "Evans, P., McAlister-Shields, L., Manuel, M., Craig, C. J., Stokes, D. & Nguyen, H.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publications",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "In praise of \"unsung teachers\": teachers' influences on students enrolling in STEM programs with the intent of entering STEM careers",
          citation: "Craig, C. J., Evans, P., Verma, R., Stokes, D., & Li, J. (2021). In praise of \"unsung teachers\": teachers' influences on students enrolling in STEM programs with the intent of entering STEM careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 135–158). Emerald Publishing (teachHOUSTON).",
          authors: "Craig, C. J., Evans, P., Verma, R., Stokes, D., & Li, J.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publishing",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "Parents' influence on undergraduate and graduate students' entering the STEM disciplines and STEM careers",
          citation: "Craig, C. J., Verma, R., Stokes, D., Evans, P., & Abrol, B. (2021). Parents' influence on undergraduate and graduate students' entering the STEM disciplines and STEM careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 109–133). Emerald Publishing Limited (teachHOUSTON).",
          authors: "Craig, C. J., Verma, R., Stokes, D., Evans, P., & Abrol, B.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publishing Limited",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "Where are the teachHOUSTON preservice candidates now? Are they still in the urban teacher force?",
          citation: "Evans, P., Manuel, M., Nguyen, H., Stokes, D., Craig, C. J., Han, X., & Morgan J. (2021). Where are the teachHOUSTON preservice candidates now? Are they still in the urban teacher force? In C. Craig, P. Evans & D. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools. Emerald Publications (teachHOUSTON).",
          authors: "Evans, P., Manuel, M., Nguyen, H., Stokes, D., Craig, C. J., Han, X., & Morgan J.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. Craig, P. Evans & D. Stokes",
          publisher: "Emerald Publications",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "The value of STEM scholarship grants to undergraduate and graduate students intending to study the STEM disciplines and pursue stem careers",
          citation: "Li, J, Gale, T., Craig, C. J., Norton, M., Evans, P., Stokes, D. & Verma, R. (2021). The value of STEM scholarship grants to undergraduate and graduate students intending to study the STEM disciplines and pursue stem careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 179–200). Emerald Publications (teachHOUSTON).",
          authors: "Li, J, Gale, T., Craig, C. J., Norton, M., Evans, P., Stokes, D. & Verma, R.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publications",
          note: "teachHOUSTON",
        },
        {
          year: "2021",
          title: "The influence of professors on students enrolled in the STEM programs with the intent of embarking on STEM careers",
          citation: "Li, J., Evans, P., Craig, C. J., Stokes, D., Verma, R., & Zhu, G. (2021). The influence of professors on students enrolled in the STEM programs with the intent of embarking on STEM careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 159-177). Emerald Publications (teachHOUSTON).",
          authors: "Li, J., Evans, P., Craig, C. J., Stokes, D., Verma, R., & Zhu, G.",
          book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
          editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
          publisher: "Emerald Publications",
          note: "teachHOUSTON",
        },
        {
          year: "2020",
          title: "Curriculum making 1",
          citation: "Craig, C. J. (2020). Curriculum making 1. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
          book: "Curriculum making, reciprocal learning and the best-loved self",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Curriculum making 2",
          citation: "Craig, C. J. (2020). Curriculum making 2. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
          book: "Curriculum making, reciprocal learning and the best-loved self",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Reciprocal learning",
          citation: "Craig, C. J. (2020). Reciprocal learning. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
          book: "Curriculum making, reciprocal learning and the best-loved self",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Best-loved self",
          citation: "Craig, C. J. (2020). Best-loved self. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
          book: "Curriculum making, reciprocal learning and the best-loved self",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Afterword",
          citation: "Craig, C. J. (2020). Afterword. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
          book: "Curriculum making, reciprocal learning and the best-loved self",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "The impact of reform policies on teachers and their practices: Case studies from four countries",
          citation: "Craig, C. J., Flores, M., Marcondes, M. I., & Parker, D. C. (2020). The impact of reform policies on teachers and their practices: Case studies from four countries. In Education beyond Crisis (pp. 3-31). Brill Sense.",
          authors: "Craig, C. J., Flores, M., Marcondes, M. I., & Parker, D. C.",
          book: "Education beyond Crisis",
          publisher: "Brill Sense",
        },
        {
          year: "2020",
          title: "Introducing the Portfolio Group (1998–Present)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Introducing the Portfolio Group (1998–Present). In Knowledge Communities in Teacher Education (pp. 1-21). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "The story before the story: The pathway to knowledge communities and the Portfolio Group",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). The story before the story: The pathway to knowledge communities and the Portfolio Group. In Knowledge Communities in Teacher Education (pp. 23-47). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Evidencing school reform through school portfolios (1998–2002)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Evidencing school reform through school portfolios (1998–2002). In Knowledge Communities in Teacher Education (pp. 49-76). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Becoming and sustaining Critical Friends (1998–Present)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Becoming and sustaining Critical Friends (1998–Present). In Knowledge Communities in Teacher Education (pp. 77-92). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Becoming Teacher Researchers (2004–2009)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Becoming Teacher Researchers (2004–2009). In Knowledge Communities in Teacher Education (pp. 93-113). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Becoming narrative inquirers (2003–2013)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Becoming narrative inquirers (2003–2013). In Knowledge Communities in Teacher Education (pp. 115-140). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Traveling journals as inquiry and professional development (2004–2006)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Traveling journals as inquiry and professional development (2004–2006). In Knowledge Communities in Teacher Education (pp. 141-161). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Engaging in Self-Study Research (2011–Present)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Engaging in Self-Study Research (2011–Present). In Knowledge Communities in Teacher Education (pp. 163-183). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Negotiating career pathway challenges (1998–Present)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Negotiating career pathway challenges (1998–Present). In Knowledge Communities in Teacher Education (pp. 185-204). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Relationships, cross-pollination, and extended collaborations (2002–Present)",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Relationships, cross-pollination, and extended collaborations (2002–Present). In Knowledge Communities in Teacher Education (pp. 205-221). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "The Portfolio Group's legacy",
          citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). The Portfolio Group's legacy. In Knowledge Communities in Teacher Education (pp. 223-250). Palgrave Macmillan Publishing.",
          authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
          book: "Knowledge Communities in Teacher Education",
          publisher: "Palgrave Macmillan Publishing",
        },
        {
          year: "2020",
          title: "Cross-Disciplinary, Cross-institutional collaboration in teacher education: Cases of learning and leading",
          citation: "Turchi, L., Craig, C. J., & McDonald, D. (2020). Cross-Disciplinary, Cross-institutional collaboration in teacher education: Cases of learning and leading. In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.1-8). Palgrave Macmillan (Faculty Academy Book).",
          authors: "Turchi, L., Craig, C. J., & McDonald, D.",
          book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
          editors: "C. Craig, L. Turchi & D. McDonald",
          publisher: "Palgrave Macmillan",
          note: "Faculty Academy Book",
        },
        {
          year: "2020",
          title: "Faculty Academy: A new version of an established concept of collaboration",
          citation: "Craig, C. J. & Curtis, G. (2020). Faculty Academy: A new version of an established concept of collaboration. In Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp. 9-24). Palgrave Macmillan.",
          authors: "Craig, C. J. & Curtis, G.",
          book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
          publisher: "Palgrave Macmillan",
        },
        {
          year: "2020",
          title: "The mentor-mentee faculty relationship: Cases of reciprocal learning and leading",
          citation: "Raven, S., Davis, T. & Craig, C. J. (2020). The mentor-mentee faculty relationship: Cases of reciprocal learning and leading. In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.83-95). Palgrave Macmillan.",
          authors: "Raven, S., Davis, T. & Craig, C. J.",
          book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
          editors: "C. Craig, L. Turchi & D. McDonald",
          publisher: "Palgrave Macmillan",
        },
        {
          year: "2020",
          title: "Generous scholarship: A counternarrative for the region and the academy",
          citation: "Craig, C. J. (2020). Generous scholarship: A counternarrative for the region and the academy. In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.351-365). Palgrave Macmillan.",
          book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
          editors: "C. Craig, L. Turchi & D. McDonald",
          publisher: "Palgrave Macmillan",
        },
        {
          year: "2020",
          title: "The Faculty Academy in review: What, so what, now what?",
          citation: "McDonald, D., Craig, C. J. & Turchi, L (2020). The Faculty Academy in review: What, so what, now what? In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.385-391). Palgrave Macmillan.",
          authors: "McDonald, D., Craig, C. J. & Turchi, L",
          book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
          editors: "C. Craig, L. Turchi & D. McDonald",
          publisher: "Palgrave Macmillan",
        },
      ],
    },
    {
      period: "2010–2019",
      description: "A decade marked by international partnerships and conceptual deepening of narrative inquiry frameworks.",
      chapters: [
        {
          year: "2019",
          title: "O desenvolvimento profissional de professores à luz da perspetiva do professor como agente do currículo",
          citation: "Craig, C. J. (2019). O desenvolvimento profissional de professores à luz da perspetiva do professor como agente do currículo. In M. Flores (Ed.). Currículo e Avaliação. Santo Tirso: Edição De Facto Editores.",
          book: "Currículo e Avaliação",
          editors: "M. Flores",
          publisher: "Edição De Facto Editores",
        },
        {
          year: "2019",
          title: "Positioning others in self-facing inquiries: Ethical challenges in self-study of teaching and teacher education research",
          citation: "Craig, C. J. (2019). Positioning others in self-facing inquiries: Ethical challenges in self-study of teaching and teacher education research. In R. Brandenberg & S. McDonough (Eds). Ethics, self-study research methodology and teacher education. Springer Nature Publishing.",
          book: "Ethics, self-study research methodology and teacher education",
          editors: "R. Brandenberg & S. McDonough",
          publisher: "Springer Nature Publishing",
        },
        {
          year: "2019",
          title: "Sustaining self and others in the teaching profession: A personal perspective",
          citation: "Craig, C. J. (2019). Sustaining self and others in the teaching profession: A personal perspective. In J. Murray, A. Swennen & C. Kosnik (Eds.) International research, policy and practice in teacher education: Insiders' perspectives. Springer Press.",
          book: "International research, policy and practice in teacher education: Insiders' perspectives",
          editors: "J. Murray, A. Swennen & C. Kosnik",
          publisher: "Springer Press",
        },
        {
          year: "2019",
          title: "Situating teacher induction in the urban teaching context: A journey through new terrain as novice teachers share stories of finding their way",
          citation: "McDonald, D., Craig, C. J. & Curtis, G. (2019). Situating teacher induction in the urban teaching context: A journey through new terrain as novice teachers share stories of finding their way. In D. McDonald (Ed.). Facing Challenges and Complexities in Retention of Novice Teachers (pp. 1-2). Information Age Publishing.",
          authors: "McDonald, D., Craig, C. J. & Curtis, G.",
          book: "Facing Challenges and Complexities in Retention of Novice Teachers",
          editors: "D. McDonald",
          publisher: "Information Age Publishing",
        },
        {
          year: "2019",
          title: "The Gordian knot of teacher induction: When context trumps teacher preparation and the desire to teach",
          citation: "Craig, C. J., Evans, P., Li, J. & Stokes, D. (2019). The Gordian knot of teacher induction: When context trumps teacher preparation and the desire to teach. In D. McDonald (Ed.). Facing Challenges and Complexities in Retention of Novice Teachers (pp. 185-204). Information Age Publishing. (teachHOUSTON)",
          authors: "Craig, C. J., Evans, P., Li, J. & Stokes, D.",
          book: "Facing Challenges and Complexities in Retention of Novice Teachers",
          editors: "D. McDonald",
          publisher: "Information Age Publishing",
          note: "teachHOUSTON",
        },
        {
          year: "2019",
          title: "A big picture view of teacher induction experiences across the disciplines: Helping policy makers see the forest through the trees",
          citation: "McDonald, D., Craig, C. J. & Curtis, G. (2019). A big picture view of teacher induction experiences across the disciplines: Helping policy makers see the forest through the trees. In D. McDonald (Ed.). Facing Challenges and Complexities in Retention of Novice Teachers. Information Age Publishing.",
          authors: "McDonald, D., Craig, C. J. & Curtis, G.",
          book: "Facing Challenges and Complexities in Retention of Novice Teachers",
          editors: "D. McDonald",
          publisher: "Information Age Publishing",
        },
        {
          year: "2018",
          title: "Preface",
          citation: "Craig, C. J. (2018). Preface. In J. Hwang (Author). Preservice teacher education in Southwest China. Palgrave-Macmillan.",
          book: "Preservice teacher education in Southwest China",
          editors: "J. Hwang",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2018",
          title: "Preface",
          citation: "Craig, C. J. (2018). Preface. In S. Xu (Author). Cross-cultural schooling experiences of Chinese immigrant families. Palgrave-Macmillan.",
          book: "Cross-cultural schooling experiences of Chinese immigrant families",
          editors: "S. Xu",
          publisher: "Palgrave-Macmillan",
        },
        {
          year: "2018",
          title: "Foreword",
          citation: "Craig, C. J. (2018). Foreword. Pre-service teacher education in southwest China: A narrative inquiry through cross-cultural teacher development. Book Series: Intercultural reciprocal learning in Chinese and Western Education. pp v-vi.",
          book: "Pre-service teacher education in southwest China: A narrative inquiry through cross-cultural teacher development",
          publisher: "Intercultural reciprocal learning in Chinese and Western Education",
        },
        {
          year: "2017",
          title: "Developing STEM teachers through both informal and formal learning experiences",
          citation: "Stokes, D., Evans, P., & Craig, C. J. (2017). Developing STEM teachers through both informal and formal learning experiences. In J. Mena, A. Valcarcel, F. Garcia-Penalvo & M. Martin del Pozo. Search and research: Teacher education for contemporary contexts (pp. 961-972). Ediciones Universidad de Salamanca (teachHOUSTON).",
          authors: "Stokes, D., Evans, P., & Craig, C. J.",
          book: "Search and research: Teacher education for contemporary contexts",
          editors: "J. Mena, A. Valcarcel, F. Garcia-Penalvo & M. Martin del Pozo",
          publisher: "Ediciones Universidad de Salamanca",
          note: "teachHOUSTON",
        },
        {
          year: "2017",
          title: "Parallel stories: Teachers and facilitators in a transformative online teacher learning community",
          citation: "Li, J., Yang, X., & Craig, C. J. (2017). Parallel stories: Teachers and facilitators in a transformative online teacher learning community. In J. Mena, A. Valcarcel, F. Garcia-Penalvo & M. Martin del Pozo. Search and research: Teacher education for contemporary contexts (pp. 1093-1100). Ediciones Universidad de Salamanca.",
          authors: "Li, J., Yang, X., & Craig, C. J.",
          book: "Search and research: Teacher education for contemporary contexts",
          editors: "J. Mena, A. Valcarcel, F. Garcia-Penalvo & M. Martin del Pozo",
          publisher: "Ediciones Universidad de Salamanca",
        },
        {
          year: "2017",
          title: "Sustaining teachers: Attending to the best-loved self in teacher education and beyond",
          citation: "Craig, C. J. (2017). Sustaining teachers: Attending to the best-loved self in teacher education and beyond. In X. Zhu, A. L. Goodwin & H. Zhang (Eds). Quality of teacher education and learning (New Frontiers of Educational Research Series) (pp. 193-205). Springer.",
          book: "Quality of teacher education and learning (New Frontiers of Educational Research Series)",
          editors: "X. Zhu, A. L. Goodwin & H. Zhang",
          publisher: "Springer",
        },
        {
          year: "2017",
          title: "Foreword",
          citation: "Craig, C. J. (2017). Foreword. In N. Lyons & C. Halton (Eds.) Interrogating learning over time: How people learn and know and use that knowledge. http://www.nairtl.ie/documents/LearningOver Time_2017",
          book: "Interrogating learning over time: How people learn and know and use that knowledge",
          editors: "N. Lyons & C. Halton",
        },
        {
          year: "2017",
          title: "Learning the contents of teaching in teacher education",
          citation: "Craig, C. J. (2017). Learning the contents of teaching in teacher education. In J. Clandinin & J. Husu (Eds.), The SAGE Handbook of Research on Teacher Education (pp. 627-632). SAGE Publications Ltd.",
          book: "The SAGE Handbook of Research on Teacher Education",
          editors: "J. Clandinin & J. Husu",
          publisher: "SAGE Publications Ltd",
        },
        {
          year: "2017",
          title: "Attracting, preparing and retaining teachers in high need areas: A science as inquiry model of teacher education",
          citation: "Craig, C. J., Evans, P., Bott, S., Stokes, D., & Abrol, B. (2017). Attracting, preparing and retaining teachers in high need areas: A science as inquiry model of teacher education. In M. Peters, B. Cowie & I. Menter (Eds.) A Companion to Teacher Education (pp. 455-470). Springer Publications. (teachHOUSTON)",
          authors: "Craig, C. J., Evans, P., Bott, S., Stokes, D., & Abrol, B.",
          book: "A Companion to Teacher Education",
          editors: "M. Peters, B. Cowie & I. Menter",
          publisher: "Springer Publications",
          note: "teachHOUSTON",
        },
        {
          year: "2016",
          title: "Crossroads in English language teaching",
          citation: "Haworth, P. & Craig, C. J. (2016). Crossroads in English language teaching. In P. Haworth & C. Craig (Eds.) The career trajectories of English language teachers (pp. 11-14). Symposium Books.",
          authors: "Haworth, P. & Craig, C. J.",
          book: "The career trajectories of English language teachers",
          editors: "P. Haworth & C. Craig",
          publisher: "Symposium Books",
        },
        {
          year: "2016",
          title: "Reflecting on the changing nature of English language learning internationally, the status of the profession, and future visions for teacher education",
          citation: "Craig, C. J. & Haworth, P. (2016). Reflecting on the changing nature of English language learning internationally, the status of the profession, and future visions for teacher education. In Haworth, P. & Craig, C. (Eds). The career trajectories of English language teachers (pp. 237-247). Symposium Books.",
          authors: "Craig, C. J. & Haworth, P.",
          book: "The career trajectories of English language teachers",
          editors: "Haworth, P. & Craig, C.",
          publisher: "Symposium Books",
        },
        {
          year: "2016",
          title: "Sustaining self and others in the teaching profession: A group self-study",
          citation: "Craig, C. J., Curtis, G., & Kelley, M. (2016). Sustaining self and others in the teaching profession: A group self-study. In D. Garbett & A. Ovens (Eds.), Enacting self-study as methodology for professional inquiry (pp. 133-140). Self-Study of Teacher Education Practices.",
          authors: "Craig, C. J., Curtis, G., & Kelley, M.",
          book: "Enacting self-study as methodology for professional inquiry",
          editors: "D. Garbett & A. Ovens",
          publisher: "Self-Study of Teacher Education Practices",
        },
        {
          year: "2016",
          title: "Preservice teacher's reflective journaling: A way to know culture",
          citation: "Craig, C. J., Zou, Y., & Curtis, G. (2016). Preservice teacher's reflective journaling: A way to know culture. In J.C.-K Lee, C. Day (Eds.), Quality and change in teacher education. Professional learning and development in schools and higher education (pp. 175-194). Springer International Publishing.",
          authors: "Craig, C. J., Zou, Y., & Curtis, G.",
          book: "Quality and change in teacher education. Professional learning and development in schools and higher education",
          editors: "J.C.-K Lee, C. Day",
          publisher: "Springer International Publishing",
        },
        {
          year: "2016",
          title: "Structure of teacher education",
          citation: "Craig, C. J. (2016). Structure of teacher education. In J. Loughran & M. L. Hamilton (Eds.) International handbook of teacher education (pp. 69-135). Springer Publications.",
          book: "International handbook of teacher education",
          editors: "J. Loughran & M. L. Hamilton",
          publisher: "Springer Publications",
        },
        {
          year: "2015",
          title: "Introductory chapter",
          citation: "Craig, C. J. (2015). Introductory chapter. In C. Craig & L. Orland-Barak (Eds.), International Teacher Education: Promising Pedagogies, Part C. Emerald Publishing",
          book: "International Teacher Education: Promising Pedagogies, Part C",
          editors: "C. Craig & L. Orland-Barak",
          publisher: "Emerald Publishing",
        },
        {
          year: "2015",
          title: "Concluding chapter",
          citation: "Craig, C. J. (2015). Concluding chapter. In C. Craig & L. Orland-Barak (Eds.), International Teacher Education: Promising Pedagogies, Part C. Emerald Publishing.",
          book: "International Teacher Education: Promising Pedagogies, Part C",
          editors: "C. Craig & L. Orland-Barak",
          publisher: "Emerald Publishing",
        },
        {
          year: "2015",
          title: "Series concluding chapter",
          citation: "Craig, C. J. (2015). Series concluding chapter. In C. Craig & L. Orland-Barak (Eds.), International Teacher Education: Promising Pedagogies, Part C. Emerald Publishing.",
          book: "International Teacher Education: Promising Pedagogies, Part C",
          editors: "C. Craig & L. Orland-Barak",
          publisher: "Emerald Publishing",
        },
        {
          year: "2015",
          title: "Deaning: Duty and desire",
          citation: "Craig, C. J. (2015). Deaning: Duty and desire. In R. Clift, J. Loughran & C. Craig (Eds.), Inside the role of Dean: International perspectives on leading in higher education (pp. x-xi). Routledge.",
          book: "Inside the role of Dean: International perspectives on leading in higher education",
          editors: "R. Clift, J. Loughran & C. Craig",
          publisher: "Routledge",
        },
        {
          year: "2015",
          title: "Introductory chapter",
          citation: "Craig, C. J. (2015). Introductory chapter. In L. Orland-Barak & C. Craig (Eds), International Teacher Education: Promising Pedagogies, Part B. Emerald Publishing.",
          book: "International Teacher Education: Promising Pedagogies, Part B",
          editors: "L. Orland-Barak & C. Craig",
          publisher: "Emerald Publishing",
        },
        {
          year: "2015",
          title: "Concluding chapter",
          citation: "Craig, C. J. (2015). Concluding chapter. In L. Orland-Barak & C. Craig (Eds), International Teacher Education: Promising Pedagogies, Part B. Emerald Publishing.",
          book: "International Teacher Education: Promising Pedagogies, Part B",
          editors: "L. Orland-Barak & C. Craig",
          publisher: "Emerald Publishing",
        },
        {
          year: "2015",
          title: "Preface",
          citation: "Craig, C. J., Clift, R., Loughran, J., & Mills, J. (2015). Preface. In Inside the role of dean: International perspectives on leading in higher Education (pp. ix-x). Routledge.",
          authors: "Craig, C. J., Clift, R., Loughran, J., & Mills, J.",
          book: "Inside the role of dean: International perspectives on leading in higher Education",
          publisher: "Routledge",
        },
        {
          year: "2014",
          title: "Introductory chapter",
          citation: "Craig, C. J. (2014). Introductory chapter. In C. Craig & L. Orland-Barak (Eds.), International Teacher Education: Promising Pedagogies, Part A. Emerald Publishing.",
          book: "International Teacher Education: Promising Pedagogies, Part A",
          editors: "C. Craig & L. Orland-Barak",
          publisher: "Emerald Publishing",
        },
        {
          year: "2014",
          title: "Concluding chapter",
          citation: "Craig, C. J. (2014). Concluding chapter. In C. Craig & L. Orland-Barak (Eds.), International Teacher Education: Promising Pedagogies, Part A. Emerald Publishing.",
          book: "International Teacher Education: Promising Pedagogies, Part A",
          editors: "C. Craig & L. Orland-Barak",
          publisher: "Emerald Publishing",
        },
        {
          year: "2013",
          title: "The future of teaching and teacher education: Agency through collaboration and \"going public.\"",
          citation: "Meijer, P. & Craig, C. J. (2013). The future of teaching and teacher education: Agency through collaboration and \"going public.\" In R. Vanderlinde, I. Rots, M. Tuytens, K. Rutten, I. Ruys, R. Soetaert, & M. Valcke (Eds.), Essays over de leraar en de toekomst van de lerarenopleiding (Essays about teachers and the future of teacher education). (pp. 271-280). Academia Press.",
          authors: "Meijer, P. & Craig, C. J.",
          book: "Essays over de leraar en de toekomst van de lerarenopleiding (Essays about teachers and the future of teacher education)",
          editors: "R. Vanderlinde, I. Rots, M. Tuytens, K. Rutten, I. Ruys, R. Soetaert, & M. Valcke",
          publisher: "Academia Press",
        },
        {
          year: "2013",
          title: "The political dimension of a teacher research group",
          citation: "Kelley, M., Reid, D., Gray, P. & Craig, C. J. (2013). The political dimension of a teacher research group. In M. L. Buffington & S. W. McKay (Eds.), Practice theory: Seeing the power of art teacher researchers (pp. 283-284). National Art Education Association (NAEA) (Portfolio Group).",
          authors: "Kelley, M., Reid, D., Gray, P. & Craig, C. J.",
          book: "Practice theory: Seeing the power of art teacher researchers",
          editors: "M. L. Buffington & S. W. McKay",
          publisher: "National Art Education Association (NAEA)",
          note: "Portfolio Group",
        },
        {
          year: "2013",
          title: "Life on school landscapes: Teachers' experiences, relationships, and emotions",
          citation: "Craig, C. J. (2013). Life on school landscapes: Teachers' experiences, relationships, and emotions. In M. Newberry, A. Gallant & P. Riley (Eds.), Emotions and school: Understanding how the hidden curriculum influences relationships, leadership, teaching, and learning (pp.99-117). Emerald Group Publishing Limited.",
          book: "Emotions and school: Understanding how the hidden curriculum influences relationships, leadership, teaching, and learning",
          editors: "M. Newberry, A. Gallant & P. Riley",
          publisher: "Emerald Group Publishing Limited",
        },
        {
          year: "2013",
          title: "Foreword",
          citation: "Craig, C. J. (2013). Foreword. In M. Flores (Ed.), Back to the future: Legacies, continuities and changes in Educational policy, practice and research (pp. ix-x). Springer Science & Business Media.",
          book: "Back to the future: Legacies, continuities and changes in Educational policy, practice and research",
          editors: "M. Flores",
          publisher: "Springer Science & Business Media",
        },
        {
          year: "2013",
          title: "Foreword",
          citation: "Craig, C. J. (2013). Foreword. In C. Craig, P. Meijer & J. Broeckmans (Eds.), From teacher thinking to teachers and teaching: The evolution of a research community (Advances in Research in Teaching Volume 19, pp. xv-xviii). Emerald Group Publishing.",
          book: "From teacher thinking to teachers and teaching: The evolution of a research community (Advances in Research in Teaching Volume 19)",
          editors: "C. Craig, P. Meijer & J. Broeckmans",
          publisher: "Emerald Group Publishing",
        },
        {
          year: "2012",
          title: "Restructuring teachers' learning environments",
          citation: "Craig, C. J. (2012). Restructuring teachers' learning environments. In M. Ben-Peretz, S. Kleeman, R. Richenberg, & S. Shimoni (Eds.), Teacher educators as members of an evolving profession (pp. 133-154). Rowman & Littlefield & MOFET Institute.",
          book: "Teacher educators as members of an evolving profession",
          editors: "M. Ben-Peretz, S. Kleeman, R. Richenberg, & S. Shimoni",
          publisher: "Rowman & Littlefield & MOFET Institute",
        },
        {
          year: "2012",
          title: "Tensões no desenvolvimento professional e na comunidade: Variações sobre um tema recorrente na reforma escolar",
          citation: "Craig, C. J. (2012). Tensões no desenvolvimento professional e na comunidade: Variações sobre um tema recorrente na reforma escolar. In M. Flores & R. Illidio Ferreira (Eds.), Currículo e Comunidades de aprendizagem: Desafio e perspectives (pp. 17-57). Edição De Facto Editores.",
          book: "Currículo e Comunidades de aprendizagem: Desafio e perspectives",
          editors: "M. Flores & R. Illidio Ferreira",
          publisher: "Edição De Facto Editores",
        },
        {
          year: "2012",
          title: "Teacher professional development through a teacher-as-curriculum maker lens",
          citation: "Craig, C. J. (2012). Teacher professional development through a teacher-as-curriculum maker lens. In M. Kooy & K. van Veen (Eds.), Teacher learning that matters: International perspectives (pp. 100-112). Routledge.",
          book: "Teacher learning that matters: International perspectives",
          editors: "M. Kooy & K. van Veen",
          publisher: "Routledge",
        },
        {
          year: "2011",
          title: "The state of teaching practice in the United States",
          citation: "Craig, C. J. (2011). The state of teaching practice in the United States. In C. Day & C. Laneve (Eds.), Analysis of educational practices: A comparison of research models. Editrice La Scuola.",
          book: "Analysis of educational practices: A comparison of research models",
          editors: "C. Day & C. Laneve",
          publisher: "Editrice La Scuola",
        },
        {
          year: "2011",
          title: "Katherine Vickery: Female visionary",
          citation: "Craig, C. J. (2011). Katherine Vickery: Female visionary. The history of Kappa Delta Pi. Rowman & Littlefield.",
          book: "The history of Kappa Delta Pi",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2011",
          title: "Preface",
          citation: "Craig, C. J. (2011). Preface. In M. Rice (Author). Adolescent boys' literate identities. Emerald Books.",
          book: "Adolescent boys' literate identities",
          editors: "M. Rice",
          publisher: "Emerald Books",
        },
        {
          year: "2011",
          title: "Narrative inquiry in teaching and teacher education",
          citation: "Craig, C. J. (2011). Narrative inquiry in teaching and teacher education. In J. Kitchen, D. Ciuffetelli-Parker & D. Pushor (Eds.), Narrative inquiries into curriculum making in teacher education (pp. 19-43). Emerald Publishing. (highly cited; only narrative inquiry literature review produced in the field).",
          book: "Narrative inquiries into curriculum making in teacher education",
          editors: "J. Kitchen, D. Ciuffetelli-Parker & D. Pushor",
          publisher: "Emerald Publishing",
          note: "highly cited; only narrative inquiry literature review produced in the field",
        },
        {
          year: "2011",
          title: "Introduction",
          citation: "Craig, C. J. & Deretchin, L. (2011). Introduction. In C. Craig & L. Deretchin (Eds.), Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume II. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume II",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2011",
          title: "Summary and implications",
          citation: "Craig, C. J. & Deretchin, L. (2011). Summary and implications. In C. Craig & L. Deretchin (Eds.), Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume II. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume II",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2011",
          title: "Preface",
          citation: "Craig, C. J. & Pinnegar, S. (2011). Preface. In K. Malu (Ed.), Voices from the middle: Narratives for, by, and about the middle level community. Information Age Publishing.",
          authors: "Craig, C. J. & Pinnegar, S.",
          book: "Voices from the middle: Narratives for, by, and about the middle level community",
          editors: "K. Malu",
          publisher: "Information Age Publishing",
        },
        {
          year: "2011",
          title: "The journey from school to one-room schoolhouse: Using art and drama to address the creative void",
          citation: "Craig, C. J. & Hwang, S. (2011). The journey from school to one-room schoolhouse: Using art and drama to address the creative void. In B. Uhrmacher & C. Bunn (Eds.), Beyond the one room schoolhouse (pp. 55-61). Sense Publishers.",
          authors: "Craig, C. J. & Hwang, S.",
          book: "Beyond the one room schoolhouse",
          editors: "B. Uhrmacher & C. Bunn",
          publisher: "Sense Publishers",
        },
        {
          year: "2010",
          title: "Revisiting self in the midst of NCATE and other accountability demands",
          citation: "Craig, C. J. (2010). Revisiting self in the midst of NCATE and other accountability demands. In N. Wentworth & L. Erickson (Eds.), Tensions in teacher preparation: Accountability, assessment, and accreditation (pp. 183-198). Emerald Publishing.",
          book: "Tensions in teacher preparation: Accountability, assessment, and accreditation",
          editors: "N. Wentworth & L. Erickson",
          publisher: "Emerald Publishing",
        },
        {
          year: "2010",
          title: "Introduction",
          citation: "Craig, C. J. & Deretchin, L. (2010). Introduction. In C. Craig & L. Deretchin (Eds.), Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume I. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume I",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2010",
          title: "Summary and implications",
          citation: "Craig, C. J. & Deretchin, L. (2010). Summary and implications. In C. Craig & L. Deretchin (Eds.), Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume I. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume I",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2010",
          title: "Afterword",
          citation: "Craig, C. J. & Deretchin, L. (2010). Afterword. In C. Craig & L. Deretchin (Eds.), Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume II. Rowan & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Cultivating curious and creative minds. Teacher Education Yearbook XVIII. Volume II",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowan & Littlefield",
        },
        {
          year: "2010",
          title: "Teacher as curriculum maker",
          citation: "Craig, C. J. (2010). Teacher as curriculum maker. In C. Kridel (Ed.), The encyclopedia of curriculum studies. Sage Publications (based on Craig's fourth most cited publication).",
          book: "The encyclopedia of curriculum studies",
          editors: "C. Kridel",
          publisher: "Sage Publications",
          note: "based on Craig's fourth most cited publication",
        },
        {
          year: "2010",
          title: "Reflective practice in the professions: Teaching",
          citation: "Craig, C. J. (2010). Reflective practice in the professions: Teaching. In N. Lyons (Ed.) Handbook of reflection and reflective practice: Mapping a way of knowing for professional reflective inquiry (pp. 189-214). Springer Publishing.",
          book: "Handbook of reflection and reflective practice: Mapping a way of knowing for professional reflective inquiry",
          editors: "N. Lyons",
          publisher: "Springer Publishing",
        },
        {
          year: "2010",
          title: "Within K-12 schools for school reform: What does it take?",
          citation: "Kelley, M., Gray, P., Reid, D., & Craig, C. J. (2010). Within K-12 schools for school reform: What does it take? In N. Lyons (Ed.) Handbook of reflection and reflective practice: Mapping a way of knowing for professional reflective inquiry (pp. 273-298). Springer Publishing. (First handbook chapter ever authored by teachers—Portfolio Group members)",
          authors: "Kelley, M., Gray, P., Reid, D., & Craig, C. J.",
          book: "Handbook of reflection and reflective practice: Mapping a way of knowing for professional reflective inquiry",
          editors: "N. Lyons",
          publisher: "Springer Publishing",
          note: "First handbook chapter ever authored by teachers—Portfolio Group members",
        },
      ],
    },
    {
      period: "2000–2009",
      description: "Years of consolidation — refining the Teacher-as-Curriculum-Maker concept and developing narrative frameworks.",
      chapters: [
        {
          year: "2009",
          title: "Trustworthiness in self-study research",
          citation: "Craig, C. J. (2009). Trustworthiness in self-study research. In C. Lassonde, S. Galman, & C. Kosnik (Eds.), Self-study research methodologies for teacher educators (pp. 21-34). Brill.",
          book: "Self-study research methodologies for teacher educators",
          editors: "C. Lassonde, S. Galman, & C. Kosnik",
          publisher: "Brill",
        },
        {
          year: "2009",
          title: "Blindsided",
          citation: "Craig, C. J. (2009). Blindsided. In D. Smith & P. Goldblatt (Eds.), Exploring Leadership and Ethical Practice through Professional Inquiry (Chapter 13, pp. 253-255). Les Presses de Universität Laval.",
          book: "Exploring Leadership and Ethical Practice through Professional Inquiry (Chapter 13)",
          editors: "D. Smith & P. Goldblatt",
          publisher: "Les Presses de Universität Laval",
        },
        {
          year: "2009",
          title: "Posing questions: Teacher research groups in search of answers",
          citation: "Kelley, M., North, K., & Craig, C. J. (2009). Posing questions: Teacher research groups in search of answers. In C. Craig & L. Deretchin (Eds.), Teacher learning in small group settings (Teacher Education Yearbook XVII) (pp. 66-87). Rowman & Littlefield.",
          authors: "Kelley, M., North, K., & Craig, C. J.",
          book: "Teacher learning in small group settings (Teacher Education Yearbook XVII)",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2009",
          title: "The Faculty Academy: A place for grounding and growth",
          citation: "Benavente-McEnery, L., Bickham, B., Boske, C., Foster, A., Markello, C., McCormack, S., & Craig, C. J. (2009). The Faculty Academy: A place for grounding and growth. In C. Craig & L. Deretchin (Eds.), Teacher learning in small group settings (Teacher Education Yearbook XVII) (pp. 343-367). Rowman & Littlefield (Faculty Academy)",
          authors: "Benavente-McEnery, L., Bickham, B., Boske, C., Foster, A., Markello, C., McCormack, S., & Craig, C. J.",
          book: "Teacher learning in small group settings (Teacher Education Yearbook XVII)",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
          note: "Faculty Academy",
        },
        {
          year: "2008",
          title: "Introduction",
          citation: "Craig, C. J. & Deretchin, L. (2008). Introduction. In C. Craig & L. Deretchin (Eds.), Imagining a renaissance in teacher education. Teacher Education Yearbook XVI. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Imagining a renaissance in teacher education. Teacher Education Yearbook XVI",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2008",
          title: "Afterword",
          citation: "Craig, C. J. & Deretchin, L. (2008). Afterword. In C. Craig & L. Deretchin (Eds.), Imagining a renaissance in teacher education. Teacher Education Yearbook XVI. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "Imagining a renaissance in teacher education. Teacher Education Yearbook XVI",
          editors: "C. Craig & L. Deretchin",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2008",
          title: "Teacher research and teacher as researcher",
          citation: "Craig, C. J. (2008). Teacher research and teacher as researcher (Volume 1, Chapter 44). In L. Saha & G. Dworkin (Eds.) International Handbook of Teachers and Teaching (pp. 61-70). Springer Publishing.",
          book: "International Handbook of Teachers and Teaching (Volume 1, Chapter 44)",
          editors: "L. Saha & G. Dworkin",
          publisher: "Springer Publishing",
        },
        {
          year: "2008",
          title: "Cultivating the image of teachers as curriculum makers",
          citation: "Craig, C. J., & Ross, V.(2008). Cultivating the image of teachers as curriculum makers. (Chapter 14). In F. Michael Connelly (Ed.) Handbook of curriculum and instruction. Sage Publications (fourth most cited publication).",
          authors: "Craig, C. J., & Ross, V.",
          book: "Handbook of curriculum and instruction (Chapter 14)",
          editors: "F. Michael Connelly",
          publisher: "Sage Publications",
          note: "fourth most cited publication",
        },
        {
          year: "2007",
          title: "Introduction",
          citation: "Craig, C. J. & Deretchin, L. (2007). Introduction. In L. Deretchin & C. Craig (Eds.), International research on the impact of accountability systems. Teacher Education Yearbook XV. Rowman & Littlefield.",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "International research on the impact of accountability systems. Teacher Education Yearbook XV",
          editors: "L. Deretchin & C. Craig",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2007",
          title: "Afterword",
          citation: "Craig, C. J. & Deretchin, L. (2007). Afterword. In L. Deretchin & C. Craig (Eds.), International research on the impact of accountability systems. Teacher Education Yearbook XV. Rowman & Littlefield",
          authors: "Craig, C. J. & Deretchin, L.",
          book: "International research on the impact of accountability systems. Teacher Education Yearbook XV",
          editors: "L. Deretchin & C. Craig",
          publisher: "Rowman & Littlefield",
        },
        {
          year: "2006",
          title: "Relational reverberations: Shaping and reshaping narrative inquiries in the midst of storied lives and contexts",
          citation: "Craig, C. J., & Huber, J. (2006). Relational reverberations: Shaping and reshaping narrative inquiries in the midst of storied lives and contexts. In D. Jean Clandinin (Ed.) Handbook of narrative inquiry: Mapping a Methodology (pp. 251-262). Sage Publications (fifth most cited publication).",
          authors: "Craig, C. J., & Huber, J.",
          book: "Handbook of narrative inquiry: Mapping a Methodology",
          editors: "D. Jean Clandinin",
          publisher: "Sage Publications",
          note: "fifth most cited publication",
        },
        {
          year: "2005",
          title: "Inquiry as stance: An administrator-initiated narrative practice",
          citation: "Craig, C. J. (2005). Inquiry as stance: An administrator-initiated narrative practice. In G. Ponder & D. Strahan (Eds.), Deep Change: Cases and Commentary on Schools and Programs of Successful Reform in High Stakes States (pp. 107-120). Information Age Publishing.",
          book: "Deep Change: Cases and Commentary on Schools and Programs of Successful Reform in High Stakes States",
          editors: "G. Ponder & D. Strahan",
          publisher: "Information Age Publishing",
        },
        {
          year: "2004",
          title: "\"They're Angels\" response",
          citation: "Craig, C. J. (2004). \"They're Angels\" response. In Ontario Teachers Federation (Ed.), Cases as catalysts: Collaborative inquiry for teacher education. Sage Publications.",
          book: "Cases as catalysts: Collaborative inquiry for teacher education",
          editors: "Ontario Teachers Federation",
          publisher: "Sage Publications",
        },
        {
          year: "2004",
          title: "The Teacher-as-Curriculum-Maker: A Reconsideration",
          citation: "Craig, C. J. (2004). The Teacher-as-Curriculum-Maker: A Reconsideration. In Teacher Thinking, Beliefs and Knowledge in Education. Routledge.",
          book: "Teacher Thinking, Beliefs and Knowledge in Education",
          publisher: "Routledge",
        },
        {
          year: "2003",
          title: "School as parkland: Re-storying a \"story of school.\"",
          citation: "Craig, C. J. (2003). School as parkland: Re-storying a \"story of school.\" In D. Callejo Pérez, S. Fain & J. Slater (Eds.), The pedagogy of place: Seeing Space as Cultural Education. Peter Lang Inc., International Academic Publishers.",
          book: "The pedagogy of place: Seeing Space as Cultural Education",
          editors: "D. Callejo Pérez, S. Fain & J. Slater",
          publisher: "Peter Lang Inc., International Academic Publishers",
        },
        {
          year: "2002",
          title: "Nelda Mae Davis",
          citation: "Craig, C. J. (2002). Nelda Mae Davis. In Margaret Crocco & O.L. Davis (Eds.), Building a legacy: Women in social education 1784-1984 (pp.95-96). National Council for the Social Studies.",
          book: "Building a legacy: Women in social education 1784-1984",
          editors: "Margaret Crocco & O.L. Davis",
          publisher: "National Council for the Social Studies",
        },
        {
          year: "2002",
          title: "The development of teachers' narrative authority in knowledge communities: A narrative approach to teacher learning",
          citation: "Craig, C. J. & Olson, M. (2002). The development of teachers' narrative authority in knowledge communities: A narrative approach to teacher learning. In N. Lyons & V. LaBoskey (Eds.), Narrative inquiry in practice: Advancing the knowledge of teaching (pp. 115-129). Teachers College Press.",
          authors: "Craig, C. J. & Olson, M.",
          book: "Narrative inquiry in practice: Advancing the knowledge of teaching",
          editors: "N. Lyons & V. LaBoskey",
          publisher: "Teachers College Press",
        },
        {
          year: "2002",
          title: "Teaching as a profession: Two variations on a theme",
          citation: "Craig, C. J. & Pembrook, R. G. (2002). Teaching as a profession: Two variations on a theme. In R. Colwell & C. Richardson (Eds.) The new handbook of research on music teaching and learning (pp. 786-817). Oxford University Press.",
          authors: "Craig, C. J. & Pembrook, R. G.",
          book: "The new handbook of research on music teaching and learning",
          editors: "R. Colwell & C. Richardson",
          publisher: "Oxford University Press",
        },
        {
          year: "2001",
          title: "School portfolio development: A way to access teacher knowledge",
          citation: "Craig, C. J. (2001). School portfolio development: A way to access teacher knowledge. In C. Sugrue & C. Day (Eds.), Developing teachers and teaching practices: International perspectives (pp. 130-145). Routledge.",
          book: "Developing teachers and teaching practices: International perspectives",
          editors: "C. Sugrue & C. Day",
          publisher: "Routledge",
        },
        {
          year: "2001",
          title: "Change agent among change agents. Reform in the intermediary zone",
          citation: "Craig, C. J. (2001). Change agent among change agents. Reform in the intermediary zone. In F. Rust & H. Freidus (Eds.). Guiding change: New understandings of the role of change agents (pp. 120-135). Teachers College Press.",
          book: "Guiding change: New understandings of the role of change agents",
          editors: "F. Rust & H. Freidus",
          publisher: "Teachers College Press",
        },
      ],
    },
    {
      period: "1990–1999",
      description: "Foundational contributions emerging from doctoral and early postdoctoral narrative inquiry research.",
      chapters: [
        {
          year: "1999",
          title: "Life on the professional knowledge landscape: Living the image of \"principal as rebel.\"",
          citation: "Craig, C. J. (1999). Life on the professional knowledge landscape: Living the image of \"principal as rebel.\" In F. M. Connelly & D. J. Clandinin (Eds.), Shaping a professional identity: Stories of educational practice (pp. 150-167). Teachers College Press.",
          book: "Shaping a professional identity: Stories of educational practice",
          editors: "F. M. Connelly & D. J. Clandinin",
          publisher: "Teachers College Press",
        },
        {
          year: "1995",
          title: "Coming to know in the professional knowledge landscape: Benita's first year of teaching",
          citation: "Craig, C. J. (1995). Coming to know in the professional knowledge landscape: Benita's first year of teaching. In D. J. Clandinin & F. M. Connelly (Eds.), Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series) (pp.79-87). Teachers College Press.",
          book: "Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series)",
          editors: "D. J. Clandinin & F. M. Connelly",
          publisher: "Teachers College Press",
        },
        {
          year: "1995",
          title: "Dilemmas in crossing the boundaries on the professional knowledge landscape",
          citation: "Craig, C. J. (1995). Dilemmas in crossing the boundaries on the professional knowledge landscape. In D. J. Clandinin & F. M. Connelly (Eds.), Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series) (pp 16-24). Teachers College Press.",
          book: "Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series)",
          editors: "D. J. Clandinin & F. M. Connelly",
          publisher: "Teachers College Press",
        },
        {
          year: "1995",
          title: "Safe places in the professional knowledge landscape: Knowledge communities",
          citation: "Craig, C. J. (1995). Safe places in the professional knowledge landscape: Knowledge communities. In D. J. Clandinin & F. M. Connelly (Eds.), Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series) (pp. 137-141). Teachers College Press.",
          book: "Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series)",
          editors: "D. J. Clandinin & F. M. Connelly",
          publisher: "Teachers College Press",
        },
        {
          year: "1995",
          title: "A story of Tim's coming to know sacred stories in school",
          citation: "Craig, C. J. (1995). A story of Tim's coming to know sacred stories in school. In D. J. Clandinin & F. M. Connelly (Eds.), Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series) (pp. 88-101). Teachers College Press.",
          book: "Teachers' professional knowledge landscapes (Advances in Contemporary Educational Thought Series)",
          editors: "D. J. Clandinin & F. M. Connelly",
          publisher: "Teachers College Press",
          note: "Five chapters derived from Dr. Craig's dissertation; most cited publication — 2,250+ citations",
        },
        {
          year: "1993",
          title: "Expanding horizons of teacher knowing",
          citation: "Craig, C. J. (1993). Expanding horizons of teacher knowing. In L Beauchamp et al. (Eds.), Crossroads and horizons in teacher education (pp. 85-105). University of Alberta Press.",
          book: "Crossroads and horizons in teacher education",
          editors: "L Beauchamp et al.",
          publisher: "University of Alberta Press",
        },
      ],
    },
  ];

  const generalBookChapters = [
    {
      year: "in press",
      title: "Inquiring into narrative: Narrative inquiry",
      citation: "Craig, C. J. (in press). Inquiring into narrative: Narrative inquiry. In B. Irby, P. Slattery, N. Abdelrahman, M. Etchells & J. Donop (Eds) Framing research: Philosophies, theories, concepts and approaches in education. Information Age Publishing.",
      book: "Framing research: Philosophies, theories, concepts and approaches in education",
      editors: "B. Irby, P. Slattery, N. Abdelrahman, M. Etchells & J. Donop",
      publisher: "Information Age Publishing",
    },
    {
      year: "in press",
      title: "The Chicago connection: Dewey, Addams, Schwab & Jackson",
      citation: "Craig, C. J., Kelley, M., & Curtis, G. A. (in press). The Chicago connection: Dewey, Addams, Schwab & Jackson. In Craig, C. J., Norton Silk, M., & Ali, S. (Eds) Narrative inquiries into becoming a teacher: Historical to contemporary perspectives. Emerald Publishing.",
      authors: "Craig, C. J., Kelley, M., & Curtis, G. A.",
      book: "Narrative inquiries into becoming a teacher: Historical to contemporary perspectives",
      editors: "Craig, C. J., Norton Silk, M., & Ali, S.",
      publisher: "Emerald Publishing",
    },
    {
      year: "2024",
      title: "Looking back, Moving forward",
      citation: "Craig, C. J. (2024). Looking back, Moving forward. In S. Xu, Y. Liu, Zhang, Z., & M. Connelly (Eds.) West-East reciprocal learning in teacher education. Palgrave Macmillan.",
      book: "West-East reciprocal learning in teacher education",
      editors: "S. Xu, Y. Liu, Zhang, Z., & M. Connelly",
      publisher: "Palgrave Macmillan",
    },
    {
      year: "2024",
      title: "Looking back to look forward",
      citation: "Craig, C. J. (2024). Looking back to look forward. In T. Ratnam & C. J. Craig (Eds.) After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming. Emerald Publishing.",
      book: "After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming",
      editors: "T. Ratnam & C. J. Craig",
      publisher: "Emerald Publishing",
    },
    {
      year: "2024",
      title: "When not getting your due is your due: Excessive entitlement at work",
      citation: "Craig, C. J. (2024). When not getting your due is your due: Excessive entitlement at work. In T. Ratnam & C. J. Craig (Eds.) After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming. Emerald Publishing.",
      book: "After excessive teacher/faculty entitlement: Expanding the space for healing and human flourishing through ideological becoming",
      editors: "T. Ratnam & C. J. Craig",
      publisher: "Emerald Publishing",
    },
    {
      year: "2024",
      title: "The music of narrative inquiry: Characterizing, representing, and learning from experiences of experiences",
      citation: "Craig, C. J. (2024). The music of narrative inquiry: Characterizing, representing, and learning from experiences of experiences. In T. B. Schei, K. Holdhus, & A. Ehrlich (Eds.) Methodological musings: Thinking with narrative inquiry in music education research. Springer.",
      book: "Methodological musings: Thinking with narrative inquiry in music education research",
      editors: "T. B. Schei, K. Holdhus, & A. Ehrlich",
      publisher: "Springer",
    },
    {
      year: "2024",
      title: "From Bordeaux to Bari and beyond: ISATT's past, present, and future",
      citation: "Craig, C. J. (2024). From Bordeaux to Bari and beyond: ISATT's past, present, and future. In M. Kogourt-Diaz & C. Deyrich (Eds.). Inclusive educational ethics: Facing the facts. Brill Publishing.",
      book: "Inclusive educational ethics: Facing the facts",
      editors: "M. Kogourt-Diaz & C. Deyrich",
      publisher: "Brill Publishing",
    },
    {
      year: "2024",
      title: "Cover commentary",
      citation: "Craig, C. J. (2024). Cover commentary. In M. Tatto (Author). Empowering teachers for equitable and sustainable education. Routledge.",
      book: "Empowering teachers for equitable and sustainable education",
      editors: "M. Tatto",
      publisher: "Routledge",
    },
    {
      year: "2024",
      title: "Foreword",
      citation: "Craig, C. J. (2024). Foreword. In Deborah L. Morowski & L. Burlbaw (Eds). People, policies, and practices in curriculum history. Information Age Publishing.",
      book: "People, policies, and practices in curriculum history",
      editors: "Deborah L. Morowski & L. Burlbaw",
      publisher: "Information Age Publishing",
    },
    {
      year: "2024",
      title: "Annals, chronicles, and narratives of collaborative professional growth: an examination of a longstanding knowledge community",
      citation: "Kelley, M., Curtis, G. A., & Craig, C. J. (2024). Annals, chronicles, and narratives of collaborative professional growth: an examination of a longstanding knowledge community. In Exploring Meaningful and Sustainable Intentional Learning Communities for P-20 Educators (pp. 27-49). IGI Global.",
      authors: "Kelley, M., Curtis, G. A., & Craig, C. J.",
      book: "Exploring Meaningful and Sustainable Intentional Learning Communities for P-20 Educators",
      publisher: "IGI Global",
    },
    {
      year: "2023",
      title: "Foreword. Drawn to the flame: Teachers' stories of burnout",
      citation: "Craig, C. J. (2023). Foreword. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
      book: "Drawn to the flame: Teachers' stories of burnout",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Afterword. Drawn to the flame: Teachers' stories of burnout",
      citation: "Craig, C. J. (2023). Afterword. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
      book: "Drawn to the flame: Teachers' stories of burnout",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Back cover comment",
      citation: "Craig, C. J. (2023). Back cover comment. In W. Null (author). Curriculum: From theory to practice (3rd edition). Roman & Littlefield.",
      book: "Curriculum: From theory to practice (3rd edition)",
      editors: "W. Null",
      publisher: "Roman & Littlefield",
    },
    {
      year: "2023",
      title: "A narrative inquiry investigating teacher burnout at a Bronx New York Middle School in 2020",
      citation: "Scaramuzzo, P., Calabrese, J. E., & Craig, C. J. (2023). A narrative inquiry investigating teacher burnout at a Bronx New York Middle School in 2020. In Drawn to the flame: Teachers' stories of burnout. (Vol. 45, pp. 27-46). Emerald Publishing Limited.",
      authors: "Scaramuzzo, P., Calabrese, J. E., & Craig, C. J.",
      book: "Drawn to the flame: Teachers' stories of burnout (Vol. 45)",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "The burning out of teachers and administrators in public education",
      citation: "Singer, E. A., Etchells, M. J., & Craig, C. J. (2023). The burning out of teachers and administrators in public education. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
      authors: "Singer, E. A., Etchells, M. J., & Craig, C. J.",
      book: "Drawn to the flame: Teachers' stories of burnout",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Final thoughts",
      citation: "Singer, E. A., Etchells, M. J., & Craig, C. J. (2023). Final thoughts. Drawn to the flame: Teachers' stories of burnout. Emerald Publishing Limited.",
      authors: "Singer, E. A., Etchells, M. J., & Craig, C. J.",
      book: "Drawn to the flame: Teachers' stories of burnout",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Tribute to Freema Elbaz-Luwisch",
      citation: "Craig, C. J. (2023). Tribute to Freema Elbaz-Luwisch. In Approaches to Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 43, pp. 11-13). Emerald Publishing Limited.",
      book: "Approaches to Teaching and Teacher Education: ISATT's 40th Anniversary Yearbook (Vol. 43)",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Tribute to Penny Haworth",
      citation: "Kane, R. G., & Craig, C. J. (2023). Tribute to Penny Haworth. In C. Craig, J, Mena & R. Kane (Eds.), Teacher Education in the Wake of Covid-19 (Vol. 41, pp. 55-57). Emerald Publishing Limited.",
      authors: "Kane, R. G., & Craig, C. J.",
      book: "Teacher Education in the Wake of Covid-19 (Vol. 41)",
      editors: "C. Craig, J, Mena & R. Kane",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Tribute to Xiaohong Yang",
      citation: "Li, J., & Craig, C. J. (2023). Tribute to Xiaohong Yang. In C. Craig, J, Mena & R. Kane (Eds.), Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook (pp. 71-72). Emerald Publishing Limited.",
      authors: "Li, J., & Craig, C. J.",
      book: "Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook",
      editors: "C. Craig, J, Mena & R. Kane",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Tribute to Jean Clandinin",
      citation: "Pinnegar, E., & Craig, C. J. (2023). Tribute to Jean Clandinin. In Teaching and Teacher Education in International Contexts: ISATT 40th Anniversary Yearbook (pp. 7-9). Emerald Publishing Limited.",
      authors: "Pinnegar, E., & Craig, C. J.",
      book: "Teaching and Teacher Education in International Contexts: ISATT 40th Anniversary Yearbook",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2023",
      title: "Tribute to Miriam Ben-Peretz",
      citation: "Craig, C. J., & Flores, M. A. (2023). Tribute to Miriam Ben-Peretz. In C. Craig, J, Mena & R. Kane (Eds.), Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook (pp. 39-41). Emerald Publishing Limited.",
      authors: "Craig, C. J., & Flores, M. A.",
      book: "Teacher Education in the Wake of Covid-19: ISATT 40th Anniversary Yearbook",
      editors: "C. Craig, J, Mena & R. Kane",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2022",
      title: "Introduction",
      citation: "Orland-Barak, L., Flores, M., Guberman, A. & Craig, C. J. (2022). Introduction. In L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig (Eds.), A Life of Optimism: Selected Works of Miriam Ben-Peretz, Brill.",
      authors: "Orland-Barak, L., Flores, M., Guberman, A. & Craig, C. J.",
      book: "A Life of Optimism: Selected Works of Miriam Ben-Peretz",
      editors: "L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig",
      publisher: "Brill",
    },
    {
      year: "2022",
      title: "Eros and education. Miriam Ben-Peretz's Favorite Work",
      citation: "Craig, C. J. (2022). Eros and education. Miriam Ben-Peretz's Favorite Work. In L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig (Eds.), A Life of Optimism: Selected Works of Miriam Ben-Peretz. Brill.",
      book: "A Life of Optimism: Selected Works of Miriam Ben-Peretz",
      editors: "L. Orland-Barak, M. A. Flores, A. Guberman, & C. Craig",
      publisher: "Brill",
    },
    {
      year: "2022",
      title: "Foreword",
      citation: "Craig, C. J. (2022). Foreword. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education. Palgrave-Macmillan.",
      book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
      editors: "C. Craig, D. McDonald & G. Curtis",
      publisher: "Palgrave-Macmillan",
    },
    {
      year: "2022",
      title: "Tracing the roots of the best-loved self",
      citation: "Craig, C. J. (2022). Tracing the roots of the best-loved self. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 9-29). Palgrave-Macmillan.",
      book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
      editors: "C. Craig, D. McDonald & G. Curtis",
      publisher: "Palgrave-Macmillan",
    },
    {
      year: "2022",
      title: "Vignettes of the best loved self",
      citation: "Kelley, M., Curtis, G. & Craig, C. J. (2022). Vignettes of the best loved self. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 123-144). Palgrave-Macmillan.",
      authors: "Kelley, M., Curtis, G. & Craig, C. J.",
      book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
      editors: "C. Craig, D. McDonald & G. Curtis",
      publisher: "Palgrave-Macmillan",
    },
    {
      year: "2022",
      title: "Unleashing the best-loved self: Autobiographical narratives of experience in higher education",
      citation: "Monroy, M., Norton, M. & Craig, C. J. (2022). Unleashing the best-loved self: Autobiographical narratives of experience in higher education. In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 171-193). Palgrave-Macmillan.",
      authors: "Monroy, M., Norton, M. & Craig, C. J.",
      book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
      editors: "C. Craig, D. McDonald & G. Curtis",
      publisher: "Palgrave-Macmillan",
    },
    {
      year: "2022",
      title: "The best-loved self: Where to from here?",
      citation: "Craig, C. J. (2022). The best-loved self: Where to from here? In C. Craig, D. McDonald & G. Curtis (Eds). Learning, Leading and the Best-Loved Self in Teaching and Teacher Education (pp. 333-342). Palgrave-Macmillan.",
      book: "Learning, Leading and the Best-Loved Self in Teaching and Teacher Education",
      editors: "C. Craig, D. McDonald & G. Curtis",
      publisher: "Palgrave-Macmillan",
    },
    {
      year: "2022",
      title: "Cover endorsement",
      citation: "Craig, C. J. (2022). Cover endorsement. In Civic Engagement of Asian American Student Leaders by Glenda L. Wui & Cameron S. White. (Publisher)",
      book: "Civic Engagement of Asian American Student Leaders",
      editors: "Glenda L. Wui & Cameron S. White",
    },
    {
      year: "2022",
      title: "Cover endorsement",
      citation: "Craig, C. J. (2022). Cover endorsement. In B. Eng (Ed.). Crossing cultures, crossing identities: Personal narratives of teacher knowledge. Palgrave-Macmillan.",
      book: "Crossing cultures, crossing identities: Personal narratives of teacher knowledge",
      editors: "B. Eng",
      publisher: "Palgrave-Macmillan",
    },
    {
      year: "2022",
      title: "Afterword",
      citation: "Craig, C. J. (2022). Afterword. In Edward Howe (Ed.). Teacher Acculturation: Stories of pathways to teaching. Google Books.",
      book: "Teacher Acculturation: Stories of pathways to teaching",
      editors: "Edward Howe",
      publisher: "Google Books",
    },
    {
      year: "2021",
      title: "Community, identity, and change: An inquiry into professional development partnerships for literacy education in urban contexts",
      citation: "Craig, C. J. & Auzenne-Curl, C. T. (2021). Community, identity, and change: An inquiry into professional development partnerships for literacy education in urban contexts. In C. Auzenne-Curl and C. Craig (Eds.), Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37, pp. 1-18). Emerald Publishing Limited.",
      authors: "Craig, C. J. & Auzenne-Curl, C. T.",
      book: "Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37)",
      editors: "C. Auzenne-Curl and C. Craig",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2021",
      title: "Research Across Four Pandemics: The End Is a Beginning",
      citation: "Auzenne-Curl, C. T. & Craig, C. J. (2021), Research Across Four Pandemics: The End Is a Beginning. In C. Auzenne-Curl and C. Craig (Eds.), Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37, pp. 245-251). Emerald Publishing Limited.",
      authors: "Auzenne-Curl, C. T. & Craig, C. J.",
      book: "Developing Knowledge Communities through Partnerships for Literacy (Advances in Research on Teaching, Vol. 37)",
      editors: "C. Auzenne-Curl and C. Craig",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2021",
      title: "Introduction: The idea of excessive teacher entitlement: Breaking new ground",
      citation: "Ratnam, T. & Craig, C. J. (2021). Introduction: The idea of excessive teacher entitlement: Breaking new ground. In T. Ratnam & C. Craig (Eds). Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series) (pp. 1-13). Emerald Publishing.",
      authors: "Ratnam, T. & Craig, C. J.",
      book: "Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series)",
      editors: "T. Ratnam & C. Craig",
      publisher: "Emerald Publishing",
    },
    {
      year: "2021",
      title: "Back in the middle (again): Working in the midst of professors and graduate students",
      citation: "Craig, C. J. (2021). Back in the middle (again): Working in the midst of professors and graduate students, In T. Ratnam & C. Craig (Eds). Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series) (pp. 165-178). Emerald Publishing.",
      book: "Understanding Excessive Teacher and Faculty Entitlement: Digging at the roots (Advances in Research in Teaching Series)",
      editors: "T. Ratnam & C. Craig",
      publisher: "Emerald Publishing",
    },
    {
      year: "2021",
      title: "Foreword",
      citation: "Craig, C. J. (2021). Foreword. In C. Karaman & S. Edling (Eds). International perspectives on professional learning and identities in teaching: Narratives of successful teachers. Routledge.",
      book: "International perspectives on professional learning and identities in teaching: Narratives of successful teachers",
      editors: "C. Karaman & S. Edling",
      publisher: "Routledge",
    },
    {
      year: "2021",
      title: "Generative mentorship: Exemplars from a STEM teacher preparation program",
      citation: "Evans, P., Craig, C. J., & Manuel, M. (2021). Generative mentorship: Exemplars from a STEM teacher preparation program. In Mena, J. & Clarke, T. (Eds.), Teacher induction and mentoring: Supporting beginning teachers entering the profession (pp. 135-171). Brill Publishing.",
      authors: "Evans, P., Craig, C. J., & Manuel, M.",
      book: "Teacher induction and mentoring: Supporting beginning teachers entering the profession",
      editors: "Mena, J. & Clarke, T.",
      publisher: "Brill Publishing",
    },
    {
      year: "2021",
      title: "Overview of the teachHOUSTON Program",
      citation: "Evans, P., Craig, C. J., Stokes, D. & Morgan, J. (2021). Overview of the teachHOUSTON Program. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 7–26). Emerald Publications.",
      authors: "Evans, P., Craig, C. J., Stokes, D. & Morgan, J.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publications",
    },
    {
      year: "2021",
      title: "Collaboration between a physics professor and a physics teacher/teacher educator",
      citation: "Stokes, D., Evans, P., & Craig, C. J. (2021). Collaboration between a physics professor and a physics teacher/teacher educator. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 27–40). Emerald Publishing Limited.",
      authors: "Stokes, D., Evans, P., & Craig, C. J.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2021",
      title: "A narrative inquiry into teaching physics as inquiry: One teacher's journey",
      citation: "Evans, P., Stokes, D., & Craig, C. J. (2021). A narrative inquiry into teaching physics as inquiry: One teacher's journey. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 41–64). Emerald Publishing Limited.",
      authors: "Evans, P., Stokes, D., & Craig, C. J.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2021",
      title: "Examining the impact for informal experiences on preservice teachers' self-efficacy",
      citation: "Evans, P., McAlister-Shields, L., Manuel, M., Craig, C. J., Stokes, D. & Nguyen, H. (2021). Examining the impact for informal experiences on preservice teachers' self-efficacy. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 85-108). Emerald Publications.",
      authors: "Evans, P., McAlister-Shields, L., Manuel, M., Craig, C. J., Stokes, D. & Nguyen, H.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publications",
    },
    {
      year: "2021",
      title: "In praise of \"unsung teachers\": teachers' influences on students enrolling in STEM programs with the intent of entering STEM careers",
      citation: "Craig, C. J., Evans, P., Verma, R., Stokes, D., & Li, J. (2021). In praise of \"unsung teachers\": teachers' influences on students enrolling in STEM programs with the intent of entering STEM careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 135–158). Emerald Publishing (teachHOUSTON).",
      authors: "Craig, C. J., Evans, P., Verma, R., Stokes, D., & Li, J.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publishing",
    },
    {
      year: "2021",
      title: "Parents' influence on undergraduate and graduate students' entering the STEM disciplines and STEM careers",
      citation: "Craig, C. J., Verma, R., Stokes, D., Evans, P., & Abrol, B. (2021). Parents' influence on undergraduate and graduate students' entering the STEM disciplines and STEM careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 109–133). Emerald Publishing Limited (teachHOUSTON).",
      authors: "Craig, C. J., Verma, R., Stokes, D., Evans, P., & Abrol, B.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publishing Limited",
    },
    {
      year: "2021",
      title: "Where are the teachHOUSTON preservice candidates now? Are they still in the urban teacher force?",
      citation: "Evans, P., Manuel, M., Nguyen, H., Stokes, D., Craig, C. J., Han, X., & Morgan J. (2021). Where are the teachHOUSTON preservice candidates now? Are they still in the urban teacher force? In C. Craig, P. Evans & D. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools. Emerald Publications (teachHOUSTON).",
      authors: "Evans, P., Manuel, M., Nguyen, H., Stokes, D., Craig, C. J., Han, X., & Morgan J.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. Craig, P. Evans & D. Stokes",
      publisher: "Emerald Publications",
    },
    {
      year: "2021",
      title: "The value of STEM scholarship grants to undergraduate and graduate students intending to study the STEM disciplines and pursue stem careers",
      citation: "Li, J, Gale, T., Craig, C. J., Norton, M., Evans, P., Stokes, D. & Verma, R. (2021). The value of STEM scholarship grants to undergraduate and graduate students intending to study the STEM disciplines and pursue stem careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 179–200). Emerald Publications (teachHOUSTON).",
      authors: "Li, J, Gale, T., Craig, C. J., Norton, M., Evans, P., Stokes, D. & Verma, R.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publications",
    },
    {
      year: "2021",
      title: "The influence of professors on students enrolled in the STEM programs with the intent of embarking on STEM careers",
      citation: "Li, J., Evans, P., Craig, C. J., Stokes, D., Verma, R., & Zhu, G. (2021). The influence of professors on students enrolled in the STEM programs with the intent of embarking on STEM careers. In C. J. Craig, P. K. Evans & D. W. Stokes (Eds.), Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools (pp. 159-177). Emerald Publications (teachHOUSTON).",
      authors: "Li, J., Evans, P., Craig, C. J., Stokes, D., Verma, R., & Zhu, G.",
      book: "Preparing Teachers to Teach the STEM Disciplines in America's Urban Schools",
      editors: "C. J. Craig, P. K. Evans & D. W. Stokes",
      publisher: "Emerald Publications",
    },
    {
      year: "2020",
      title: "Curriculum making 1. Curriculum making, reciprocal learning and the best-loved self",
      citation: "Craig, C. J. (2020). Curriculum making 1. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
      book: "Curriculum making, reciprocal learning and the best-loved self",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Curriculum making 2. Curriculum making, reciprocal learning and the best-loved self",
      citation: "Craig, C. J. (2020). Curriculum making 2. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
      book: "Curriculum making, reciprocal learning and the best-loved self",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Reciprocal learning. Curriculum making, reciprocal learning and the best-loved self",
      citation: "Craig, C. J. (2020). Reciprocal learning. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
      book: "Curriculum making, reciprocal learning and the best-loved self",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Best-loved self. Curriculum making, reciprocal learning and the best-loved self",
      citation: "Craig, C. J. (2020). Best-loved self. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
      book: "Curriculum making, reciprocal learning and the best-loved self",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Afterword. Curriculum making, reciprocal learning and the best-loved self",
      citation: "Craig, C. J. (2020). Afterword. Curriculum making, reciprocal learning and the best-loved self. Palgrave Macmillan Publishing.",
      book: "Curriculum making, reciprocal learning and the best-loved self",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "The impact of reform policies on teachers and their practices: Case studies from four countries",
      citation: "Craig, C. J., Flores, M., Marcondes, M. I., & Parker, D. C. (2020). The impact of reform policies on teachers and their practices: Case studies from four countries. In Education beyond Crisis (pp. 3-31). Brill Sense.",
      authors: "Craig, C. J., Flores, M., Marcondes, M. I., & Parker, D. C.",
      book: "Education beyond Crisis",
      publisher: "Brill Sense",
    },
    {
      year: "2020",
      title: "Introducing the Portfolio Group (1998–Present)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Introducing the Portfolio Group (1998–Present). In Knowledge Communities in Teacher Education (pp. 1-21). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "The story before the story: The pathway to knowledge communities and the Portfolio Group",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). The story before the story: The pathway to knowledge communities and the Portfolio Group. In Knowledge Communities in Teacher Education (pp. 23-47). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Evidencing school reform through school portfolios (1998–2002)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Evidencing school reform through school portfolios (1998–2002). In Knowledge Communities in Teacher Education (pp. 49-76). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Becoming and sustaining Critical Friends (1998–Present)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Becoming and sustaining Critical Friends (1998–Present). In Knowledge Communities in Teacher Education (pp. 77-92). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Becoming Teacher Researchers (2004–2009)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Becoming Teacher Researchers (2004–2009). In Knowledge Communities in Teacher Education (pp. 93-113). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Becoming narrative inquirers (2003–2013)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Becoming narrative inquirers (2003–2013). In Knowledge Communities in Teacher Education (pp. 115-140). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Traveling journals as inquiry and professional development (2004–2006)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Traveling journals as inquiry and professional development (2004–2006). In Knowledge Communities in Teacher Education (pp. 141-161). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Engaging in Self-Study Research (2011–Present)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Engaging in Self-Study Research (2011–Present). In Knowledge Communities in Teacher Education (pp. 163-183). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Negotiating career pathway challenges (1998–Present)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Negotiating career pathway challenges (1998–Present). In Knowledge Communities in Teacher Education (pp. 185-204). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Relationships, cross-pollination, and extended collaborations (2002–Present)",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). Relationships, cross-pollination, and extended collaborations (2002–Present). In Knowledge Communities in Teacher Education (pp. 205-221). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "The Portfolio Group's legacy",
      citation: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M. (2020). The Portfolio Group's legacy. In Knowledge Communities in Teacher Education (pp. 223-250). Palgrave Macmillan Publishing.",
      authors: "Craig, C. J., Curtis, G. A., Kelley, M., Martindell, P. T., & Pérez, M. M.",
      book: "Knowledge Communities in Teacher Education",
      publisher: "Palgrave Macmillan Publishing",
    },
    {
      year: "2020",
      title: "Cross-Disciplinary, Cross-institutional collaboration in teacher education: Cases of learning and leading",
      citation: "Turchi, L., Craig, C. J., & McDonald, D. (2020). Cross-Disciplinary, Cross-institutional collaboration in teacher education: Cases of learning and leading. In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.1-8). Palgrave Macmillan (Faculty Academy Book).",
      authors: "Turchi, L., Craig, C. J., & McDonald, D.",
      book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
      editors: "C. Craig, L. Turchi & D. McDonald",
      publisher: "Palgrave Macmillan",
    },
    {
      year: "2020",
      title: "Faculty Academy: A new version of an established concept of collaboration",
      citation: "Craig, C. J. & Curtis, G. (2020). Faculty Academy: A new version of an established concept of collaboration. In Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp. 9-24). Palgrave Macmillan.",
      authors: "Craig, C. J. & Curtis, G.",
      book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
      publisher: "Palgrave Macmillan",
    },
    {
      year: "2020",
      title: "The mentor-mentee faculty relationship: Cases of reciprocal learning and leading",
      citation: "Raven, S., Davis, T. & Craig, C. J. (2020). The mentor-mentee faculty relationship: Cases of reciprocal learning and leading. In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.83-95). Palgrave Macmillan.",
      authors: "Raven, S., Davis, T. & Craig, C. J.",
      book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
      editors: "C. Craig, L. Turchi & D. McDonald",
      publisher: "Palgrave Macmillan",
    },
    {
      year: "2020",
      title: "Generous scholarship: A counternarrative for the region and the academy",
      citation: "Craig, C. J. (2020). Generous scholarship: A counternarrative for the region and the academy. In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.351-365). Palgrave Macmillan.",
      book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
      editors: "C. Craig, L. Turchi & D. McDonald",
      publisher: "Palgrave Macmillan",
    },
    {
      year: "2020",
      title: "The Faculty Academy in review: What, so what, now what?",
      citation: "McDonald, D., Craig, C. J. & Turchi, L (2020). The Faculty Academy in review: What, so what, now what? In C. Craig, L. Turchi & D. McDonald (Eds.), Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading (pp.385-391). Palgrave Macmillan.",
      authors: "McDonald, D., Craig, C. J. & Turchi, L",
      book: "Cross-Disciplinary, Cross-Institutional Collaboration in Teacher Education: Cases of Learning and Leading",
      editors: "C. Craig, L. Turchi & D. McDonald",
      publisher: "Palgrave Macmillan",
    },
  ];

  const foundationalContributions = [
    {
      title: "Teachers' Professional Knowledge Landscapes",
      citation: "Connelly, F. M., & Clandinin, D. J. (1995). Teachers' Professional Knowledge Landscapes (pp. 16–24, 79–87, 88–101, 137–141). Teachers College Press.",
      note: "Finalist for the Grawemeyer Award for Research Excellence; five chapters derived from Dr. Craig's dissertation; most cited publication — 2,250+ citations",
      description: "A foundational text that established narrative inquiry as a vital research methodology in teacher education.",
    },
    {
      title: "Shaping a Professional Identity: Stories of Educational Practice",
      citation: "Connelly, F. M., & Clandinin, D. J. (1999). Shaping a Professional Identity: Stories of Educational Practice (pp. 10–167). Teachers College Press.",
      note: "Contributed multiple chapters focused on narrative inquiry and curriculum knowledge.",
      description: "Multiple chapters exploring how teachers construct professional identity through storytelling and reflection.",
    },
  ];

  // Debug: Log that component is rendering
  console.log('BookChapters component rendering', {
    periodsCount: bookChaptersByPeriod?.length || 0,
    handbooksCount: handbookChapters?.length || 0
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        {/* Background Image with Parallax Effect */}
        <div 
          className="absolute inset-0 bg-cover opacity-60 transition-transform duration-1000"
          style={{ 
            backgroundImage: `url(/images/hero-bg.jpg)`,
            backgroundPosition: 'center 40%',
            transform: 'translateZ(0)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/70 via-sage-dark/85 to-sage-dark/90" />
        
        {/* Content */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="w-24 h-24 rounded-2xl bg-lime/20 flex items-center justify-center mx-auto mb-8 shadow-soft">
              <FileText className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Book <span className="text-lime italic">Chapters</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter max-w-3xl mx-auto">
              Contributions to Leading Educational Handbooks and Volumes
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed font-inter max-w-3xl mx-auto">
              Dr. Cheryl J. Craig's book chapters extend her narrative inquiry and curriculum scholarship into collective works that shape teacher education, research methods, and curriculum studies internationally.
            </p>
            <Button 
              onClick={scrollToChapters}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              Explore Chapters <ArrowDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Handbook Chapters Section */}
      <section id="handbook-chapters" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['handbook-header'] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has('handbook-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <BookMarked className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Handbook Chapters
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Invited contributions to leading educational handbooks and yearbooks that shape the field of teacher education and narrative inquiry.
              </p>
            </div>

            <div 
              ref={(el) => (sectionRefs.current['handbook-accordion'] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has('handbook-accordion') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Accordion type="single" collapsible className="w-full space-y-4">
                {(showAllHandbooks ? handbookChapters : handbookChapters.slice(0, 6)).map((chapter, displayIndex) => (
                  <AccordionItem
                    key={`handbook-${chapter.year}-${chapter.title.substring(0, 30)}`}
                    value={`item-${displayIndex}`}
                    className="border-2 border-sage-light rounded-2xl px-6 hover:border-lime transition-colors duration-300"
                  >
                    <AccordionTrigger className="hover:no-underline py-6">
                      <div className="flex items-start gap-4 text-left w-full">
                        <div className="flex-shrink-0 mt-1">
                          <BookOpen className="w-6 h-6 text-lime" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-xs text-lime font-semibold font-inter uppercase tracking-wide">
                              {chapter.year}
                            </span>
                            {chapter.award && (
                              <span className="text-xs text-sage-medium font-inter italic">
                                • {chapter.award}
                              </span>
                            )}
                            {chapter.note && (
                              <span className="text-xs text-sage-medium font-inter italic">
                                • {chapter.note}
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-merriweather font-bold text-sage-dark mb-2">
                            {chapter.title}
                          </h3>
                          <p className="text-sm text-sage-medium font-inter">
                            {chapter.description}
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <div className="pl-10 pt-4 border-t border-sage-light">
                        <p className="text-sm text-sage-dark/80 font-inter leading-relaxed">
                          {chapter.citation}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {handbookChapters.length > 6 && (
                <div className="text-center mt-12">
                  <Button
                    onClick={() => setShowAllHandbooks(!showAllHandbooks)}
                    variant="outline"
                    className="border-2 border-lime text-lime hover:bg-lime hover:text-sage-dark font-semibold px-8 py-6 rounded-full transition-all duration-300"
                  >
                    {showAllHandbooks ? (
                      <>
                        <ChevronUp className="w-5 h-5 mr-2" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-5 h-5 mr-2" />
                        See More ({handbookChapters.length - 6} more)
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Book Chapters Section (Organized by Period) */}
      {bookChaptersByPeriod && bookChaptersByPeriod.length > 0 ? (
        bookChaptersByPeriod.map((period, periodIndex) => {
            // Safety check
            if (!period || !period.chapters || !Array.isArray(period.chapters)) {
              return null;
            }
            
            // Background pattern: dark, light, lighter, light, lighter
            let bgClass = "bg-white";
            let textColor = "text-sage-dark";
            let headerTextColor = "text-sage-dark";
            
            if (periodIndex === 0) {
              // 2020–Present: Dark green
              bgClass = "bg-sage-dark";
              textColor = "text-white";
              headerTextColor = "text-white";
            } else if (periodIndex === 1) {
              // 2010–2019: Light
              bgClass = "bg-white";
              textColor = "text-sage-dark";
              headerTextColor = "text-sage-dark";
            } else if (periodIndex === 2) {
              // 2000–2009: Lighter (gradient)
              bgClass = "bg-gradient-to-br from-sage-light via-white to-sage-light/30";
              textColor = "text-sage-dark";
              headerTextColor = "text-sage-dark";
            } else if (periodIndex === 3) {
              // 1990–1999: Light
              bgClass = "bg-white";
              textColor = "text-sage-dark";
              headerTextColor = "text-sage-dark";
            } else {
              // 1980–1989: Lighter (gradient)
              bgClass = "bg-gradient-to-br from-sage-light via-white to-sage-light/30";
              textColor = "text-sage-dark";
              headerTextColor = "text-sage-dark";
            }
            
            return (
          <section key={periodIndex} className={`py-24 ${bgClass}`}>
            <div className="container mx-auto px-6 lg:px-12">
              <div className="max-w-7xl mx-auto">
                <div 
                  ref={(el) => (sectionRefs.current[`book-period-header-${periodIndex}`] = el)}
                  className={`mb-12 transition-all duration-700 ${
                    visibleSections.has(`book-period-header-${periodIndex}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <FileText className={`w-8 h-8 ${periodIndex === 0 ? 'text-lime' : 'text-lime'}`} />
                    <div>
                      <h2 className={`text-3xl lg:text-4xl font-merriweather font-bold ${headerTextColor}`}>
                        {period.period === "2020–Present" ? "General Book Chapters" : period.period}
                      </h2>
                      {period.period === "2020–Present" && (
                        <h3 className={`text-2xl lg:text-3xl font-merriweather font-bold mt-2 ${periodIndex === 0 ? 'text-white/90' : 'text-sage-dark'}`}>
                          2020–Present
                        </h3>
                      )}
                    </div>
                  </div>
                  <p className={`text-lg font-inter max-w-3xl mb-8 ${periodIndex === 0 ? 'text-white/90' : 'text-sage-medium'}`}>
                    {period.description}
                  </p>
                </div>

                {(() => {
                  const isExpanded = expandedPeriods.has(period.period);
                  const initialDisplayCount = 6;
                  const displayedChapters = isExpanded 
                    ? period.chapters 
                    : period.chapters.slice(0, initialDisplayCount);
                  const hasMore = period.chapters.length > initialDisplayCount;
                  
                  return (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        {displayedChapters.map((chapter, displayIndex) => {
                          // Skip if chapter is missing required fields
                          if (!chapter || !chapter.title || !chapter.year) {
                            return null;
                          }
                          
                          // Use a stable key based on chapter title and year
                          const chapterKey = `${period.period}-${chapter.year}-${(chapter.title || '').substring(0, 50).replace(/\s+/g, '-')}`;
                          const originalIndex = period.chapters.findIndex(c => 
                            c && c.title === chapter.title && c.year === chapter.year
                          );
                          const chapterIndex = originalIndex >= 0 ? originalIndex : displayIndex;
                          
                          const isDarkSection = periodIndex === 0;
                          const cardBg = isDarkSection ? "bg-white/5 backdrop-blur-sm" : "bg-white";
                          const cardBorder = isDarkSection ? "border-white/10" : "border-sage-light";
                          const cardHoverBorder = isDarkSection ? "hover:border-lime/50" : "hover:border-lime";
                          const titleColor = isDarkSection ? "text-white" : "text-sage-dark";
                          const textColor = isDarkSection ? "text-white/80" : "text-sage-medium";
                          const borderColor = isDarkSection ? "border-white/10" : "border-sage-light";
                          
                          return (
                            <div
                              key={chapterKey}
                              ref={(el) => {
                                if (el) {
                                  sectionRefs.current[`book-chapter-${periodIndex}-${chapterIndex}`] = el;
                                }
                              }}
                              className={`${cardBg} border-2 ${cardBorder} rounded-2xl p-6 ${cardHoverBorder} hover:shadow-card transition-all duration-500 hover:-translate-y-2 ${
                                visibleSections.has(`book-chapter-${periodIndex}-${chapterIndex}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                              }`}
                              style={{ transitionDelay: `${(periodIndex * 100) + (chapterIndex * 50)}ms` }}
                            >
                              <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                  <div className={`w-12 h-12 rounded-xl ${isDarkSection ? 'bg-lime/10' : 'bg-lime/10'} flex items-center justify-center flex-shrink-0`}>
                                    <BookOpen className={`w-6 h-6 ${isDarkSection ? 'text-lime' : 'text-lime'}`} />
                                  </div>
                                  <div>
                                    <span className={`text-xs text-lime font-semibold font-inter uppercase tracking-wide`}>
                                      {chapter.year || 'N/A'}
                                    </span>
                                    {chapter.authors && (
                                      <p className={`text-xs font-inter mt-1 ${isDarkSection ? 'text-white/70' : 'text-sage-medium'}`}>
                                        {chapter.authors}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                
                                <h3 className={`text-lg font-merriweather font-bold ${titleColor} leading-tight`}>
                                  {chapter.title || 'Untitled Chapter'}
                                </h3>
                                
                                <div className={`pt-4 border-t ${borderColor} space-y-2`}>
                                  {chapter.book && (
                                    <p className={`text-xs font-inter ${textColor}`}>
                                      <span className="font-semibold">In:</span> {chapter.book}
                                    </p>
                                  )}
                                  {chapter.editors && (
                                    <p className={`text-xs italic font-inter ${textColor}`}>
                                      {chapter.editors.includes("(Eds.)") || chapter.editors.includes("(Ed.)") 
                                        ? chapter.editors 
                                        : `${chapter.editors} (Eds.)`}
                                    </p>
                                  )}
                                  {chapter.publisher && (
                                    <p className={`text-xs font-inter ${textColor}`}>
                                      {chapter.publisher}
                                    </p>
                                  )}
                                  {chapter.note && (
                                    <p className={`text-xs italic font-inter ${isDarkSection ? 'text-lime/80' : 'text-lime'}`}>
                                      {chapter.note}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      
                      {hasMore && (
                        <div className="text-center mt-12">
                          <Button
                            onClick={() => togglePeriod(period.period)}
                            variant="outline"
                            className={`border-2 font-semibold px-8 py-6 rounded-full transition-all duration-300 ${
                              periodIndex === 0
                                ? "border-lime/50 text-lime hover:bg-lime/10 hover:border-lime"
                                : "border-lime text-lime hover:bg-lime hover:text-sage-dark"
                            }`}
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-5 h-5 mr-2" />
                                Show Less
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-5 h-5 mr-2" />
                                See More ({period.chapters.length - initialDisplayCount} more)
                              </>
                            )}
                          </Button>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          </section>
          );
        })
      ) : (
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <p className="text-center text-sage-medium">No book chapters data available.</p>
          </div>
        </section>
      )}

      {/* 4️⃣ Early & Foundational Contributions Section */}
      <section className="py-24 bg-sage-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div 
              ref={(el) => (sectionRefs.current['foundational-header'] = el)}
              className={`mb-12 transition-all duration-700 ${
                visibleSections.has('foundational-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <BookOpen className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-white">
                  Early & Foundational Contributions
                </h2>
              </div>
              <p className="text-lg text-white/90 font-inter max-w-3xl">
                Groundbreaking collaborative works that established narrative inquiry as a foundational research methodology.
              </p>
            </div>

            <div className="space-y-6">
              {foundationalContributions.map((contribution, index) => (
                <div
                  key={index}
                  ref={(el) => (sectionRefs.current[`foundational-${index}`] = el)}
                  className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-lime/50 hover:bg-white/10 transition-all duration-500 ${
                    visibleSections.has(`foundational-${index}`) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <BookMarked className="w-6 h-6 text-lime" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="text-xl font-merriweather font-bold text-white mb-3">
                          {contribution.title}
                        </h3>
                        <p className="text-sm text-white/80 font-inter leading-relaxed mb-3">
                          {contribution.citation}
                        </p>
                        <p className="text-sm text-white/70 italic font-inter mb-3">
                          {contribution.note}
                        </p>
                        <p className="text-sm text-white/90 font-inter leading-relaxed">
                          {contribution.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Closing Reflection Section */}
      <section className="py-24 bg-gradient-to-br from-lime/10 via-sage-light/50 to-lime/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div 
            ref={(el) => (sectionRefs.current['reflection'] = el)}
            className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
              visibleSections.has('reflection') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-white/80 backdrop-blur-sm border-2 border-lime/20 rounded-3xl p-12 shadow-card">
              <p className="text-xl lg:text-2xl text-sage-dark/90 mb-10 leading-relaxed font-inter italic">
                "Dr. Craig's book chapters trace the evolution of her research and global collaborations, weaving stories of teaching, curriculum, and identity into the broader fabric of education scholarship."
              </p>
              <Button 
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/research/conference-papers">
                  Explore Conference Papers →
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

export default BookChapters;