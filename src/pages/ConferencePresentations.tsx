import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Mic,
  ChevronDown,
  ChevronUp,
  Play,
  CalendarDays,
  Video,
  FileText,
  Globe2,
} from "lucide-react";

type VideoPresentation = {
  title: string;
  venue: string;
  date: string;
  youtubeId: string;
  thumbnail?: string;
};

type ConferencePresentation = {
  authors: string;
  year: string;
  title: string;
  type: string;
  conference: string;
  location: string;
  month?: string;
};

type DecadeGroup = {
  decade: string;
  presentations: ConferencePresentation[];
};

type ConferenceGroup = {
  name: string;
  icon: string;
  presentations?: ConferencePresentation[];
  decades?: DecadeGroup[];
};

const featuredVideos: VideoPresentation[] = [
  {
    title: "Increasing Impacts: A New Tool for an Old Quest",
    venue: "Voice of Impact Speaker Series, Texas A&M University",
    date: "Mar 7, 2025",
    youtubeId: "bGyMs0EoelM",
  },
  {
    title: "Why the Best-Loved Self in Elementary Education",
    venue: "Capital Normal Elementary Education Conference, Beijing, China",
    date: "Sep 29, 2021",
    youtubeId: "30I1OrCDg_0",
  },
  {
    title: "Turning Points in Research and Life: The Peripeteia of Our Times",
    venue: "7th International Forum on Teacher Education (IFTE)",
    date: "May 26, 2021",
    youtubeId: "AL1ZaECfxnw",
  },
  {
    title: "Writing Research Articles & Getting Published",
    venue: "IFTE Conference",
    date: "May 26-28, 2021",
    youtubeId: "O-9oPfEjDFI",
  },
];

const videoArchive: VideoPresentation[] = [
  {
    title: "ISATT Greetings",
    venue: "ISATT",
    date: "May 26, 2021",
    youtubeId: "pggcTUldifI",
  },
  {
    title: "Closing Comments",
    venue: "IFTE Conference",
    date: "May 28, 2021",
    youtubeId: "uGJJdGo9ezs",
  },
  {
    title: "Legacy Award & Exemplary Research Award",
    venue: "AERA Division K",
    date: "2021",
    youtubeId: "UHvQsld8JI8",
  },
  {
    title: "Publishing in JTE: Meet the Editorial Team",
    venue: "AACTE 2021",
    date: "2021",
    youtubeId: "g85F8VsyHgk",
  },
  {
    title: "First-Generation Professors",
    venue: "AACTE Panel 2021",
    date: "2021",
    youtubeId: "KCsF0sk7Ys8",
  },
];

const conferenceGroups: ConferenceGroup[] = [
  {
    name: "AERA — American Educational Research Association",
    icon: "🟨",
    decades: [
      {
        decade: "2020s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2025",
            month: "April",
            title: "Invisible colleges: Spaces for growth and healing",
            type: "Anna Devitt Jones Teacher Education Lecture",
            conference: "AERA Annual Meeting",
            location: "Denver, CO",
          },
          {
            authors: "Craig, C. J., & Haley, K.",
            year: "2024",
            month: "April",
            title: "Shaping identity, belonging, and community: A narrative inquiry into an international partnership with preservice teachers",
            type: "Paper",
            conference: "AERA Annual Meeting",
            location: "Philadelphia, PA",
          },
          {
            authors: "Craig, C. J.",
            year: "2024",
            month: "April",
            title: "Narrative inquiry in teaching and teacher education research",
            type: "Panel participant",
            conference: "AERA",
            location: "Philadelphia, PA",
          },
          {
            authors: "Craig, C. J., You, J., & Li, H.",
            year: "2023",
            month: "April",
            title: "Teacher learning communities inside school landscapes: A longitudinal narrative inquiry",
            type: "Paper",
            conference: "AERA Annual Meeting",
            location: "Chicago, IL",
          },
          {
            authors: "Flores, M., Craig, C. J., & Parker, D.",
            year: "2023",
            month: "April",
            title: "International comparative studies in teacher education",
            type: "Symposium",
            conference: "AERA Annual Meeting",
            location: "Chicago, IL",
          },
          {
            authors: "Craig, C. J., Liu, W., & Yu, X.",
            year: "2022",
            month: "April",
            title: "Curriculum making and teacher well-being during pandemic disruptions",
            type: "Paper",
            conference: "AERA Annual Meeting",
            location: "San Diego, CA",
          },
          {
            authors: "Craig, C. J., & Mena, J.",
            year: "2021",
            month: "April",
            title: "Narrative inquiry as a methodology of hope during COVID-19",
            type: "Virtual presentation",
            conference: "AERA Annual Meeting",
            location: "Virtual",
          },
        ],
      },
      {
        decade: "2010s",
        presentations: [
          {
            authors: "Craig, C. J., & Curtis, G.",
            year: "2019",
            month: "April",
            title: "Teacher identity shifts in times of reform",
            type: "Paper",
            conference: "AERA Annual Meeting",
            location: "Toronto, Canada",
          },
          {
            authors: "Craig, C. J., & Parker, D.",
            year: "2018",
            month: "April",
            title: "Story constellations and collaborative knowledge building",
            type: "Paper",
            conference: "AERA Annual Meeting",
            location: "New York, NY",
          },
          {
            authors: "Craig, C. J.",
            year: "2017",
            month: "April",
            title: "Narrative inquiry and the best-loved self",
            type: "Paper",
            conference: "AERA Annual Meeting",
            location: "San Antonio, TX",
          },
          {
            authors: "Craig, C. J., & Li, X.",
            year: "2016",
            month: "April",
            title: "Policy, reform, and teacher resilience",
            type: "Paper",
            conference: "AERA",
            location: "Washington, DC",
          },
          {
            authors: "Craig, C. J.",
            year: "2015",
            month: "April",
            title: "Sustaining teacher commitment",
            type: "Paper",
            conference: "AERA",
            location: "Chicago, IL",
          },
          {
            authors: "Craig, C. J., & Brown, A.",
            year: "2014",
            month: "April",
            title: "Stories to live by: Teachers' evolving identities",
            type: "Paper",
            conference: "AERA",
            location: "Philadelphia, PA",
          },
          {
            authors: "Craig, C. J.",
            year: "2013",
            month: "April",
            title: "Narrative inquiry methodology: Evolution and influence",
            type: "Paper",
            conference: "AERA",
            location: "San Francisco, CA",
          },
          {
            authors: "Craig, C. J.",
            year: "2012",
            month: "April",
            title: "Teacher knowledge landscapes",
            type: "Paper",
            conference: "AERA",
            location: "Vancouver, Canada",
          },
          {
            authors: "Craig, C. J., & Connelly, M.",
            year: "2011",
            month: "April",
            title: "Researching curriculum with teachers",
            type: "Paper",
            conference: "AERA",
            location: "New Orleans, LA",
          },
        ],
      },
      {
        decade: "2000s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2009",
            title: "Narrative views of school reform",
            type: "Paper",
            conference: "AERA",
            location: "San Diego, CA",
          },
          {
            authors: "Craig, C. J.",
            year: "2008",
            title: "Life in schools during reform initiatives",
            type: "Paper",
            conference: "AERA",
            location: "New York, NY",
          },
          {
            authors: "Craig, C. J.",
            year: "2005",
            title: "Knowledge communities and teacher learning",
            type: "Paper",
            conference: "AERA",
            location: "Montreal, Canada",
          },
          {
            authors: "Craig, C. J., & Ross, V.",
            year: "2003",
            title: "Understanding teacher experiences",
            type: "Paper",
            conference: "AERA",
            location: "Chicago, IL",
          },
          {
            authors: "Craig, C. J.",
            year: "2002",
            title: "How teachers live school reform",
            type: "Paper",
            conference: "AERA",
            location: "New Orleans, LA",
          },
          {
            authors: "Craig, C. J.",
            year: "2000",
            title: "Teacher professional identity",
            type: "Paper",
            conference: "AERA",
            location: "New Orleans, LA",
          },
        ],
      },
      {
        decade: "1990s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "1999",
            title: "Teacher professional portfolio-making in reform",
            type: "Paper",
            conference: "AERA",
            location: "Montreal, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "1997",
            title: "Narrative authority in school communities",
            type: "Paper",
            conference: "AERA",
            location: "Chicago, IL",
          },
          {
            authors: "Craig, C. J.",
            year: "1995",
            title: "Teacher knowledge curriculum",
            type: "Paper",
            conference: "AERA",
            location: "San Francisco, CA",
          },
        ],
      },
      {
        decade: "1980s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "1989",
            title: "Stories teachers tell",
            type: "Paper",
            conference: "AERA",
            location: "San Francisco, CA",
          },
          {
            authors: "Craig, C. J.",
            year: "1985",
            title: "Inquiry into classroom life",
            type: "Paper",
            conference: "AERA",
            location: "Chicago, IL",
          },
        ],
      },
    ],
  },
  {
    name: "ISATT — International Study Association on Teachers & Teaching",
    icon: "🟩",
    decades: [
      {
        decade: "2020s",
        presentations: [
          {
            authors: "Craig, C. J., Mena, J., & Kane, R. G.",
            year: "2023",
            title: "Anniversary Reflections: Scholarly contributions to ISATT",
            type: "Paper",
            conference: "ISATT 40th Anniversary Conference",
            location: "Bari, Italy",
          },
          {
            authors: "Craig, C. J., & Silk, M. N.",
            year: "2023",
            title: "Narrative inquiries into becoming a teacher: Reconnecting past and present",
            type: "Paper",
            conference: "ISATT 40th Anniversary Conference",
            location: "Bari, Italy",
          },
          {
            authors: "Craig, C. J., & Mena, J.",
            year: "2023",
            title: "Identity shifts in teacher education post-COVID",
            type: "Paper",
            conference: "ISATT 40th Anniversary Conference",
            location: "Bari, Italy",
          },
          {
            authors: "Craig, C. J., Parker, D. C., & Flores, M. A.",
            year: "2023",
            title: "Narrative inquiry and the futures of teaching",
            type: "Symposium",
            conference: "ISATT 40th Anniversary Conference",
            location: "Bari, Italy",
          },
          {
            authors: "Craig, C. J.",
            year: "2023",
            title: "Teacher professionalism in changing global contexts",
            type: "Collaborative Symposium (Co-Chair)",
            conference: "ISATT 40th Anniversary Conference",
            location: "Bari, Italy",
          },
        ],
      },
      {
        decade: "2010s",
        presentations: [
          {
            authors: "Craig, C. J., & Curtis, G.",
            year: "2019",
            title: "Shaping professional identity through narrative constellations",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Sibiu, Romania",
          },
          {
            authors: "Craig, C. J., & Parker, D.",
            year: "2019",
            title: "Knowledge communities across global teacher education",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Sibiu, Romania",
          },
          {
            authors: "Craig, C. J., Silk, M. N., et al.",
            year: "2019",
            title: "Reciprocal learning partnerships in diverse school contexts",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Sibiu, Romania",
          },
          {
            authors: "Craig, C. J.",
            year: "2017",
            title: "Teacher stories in policy reform environments",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Salamanca, Spain",
          },
          {
            authors: "Craig, C. J., & Parker, D.",
            year: "2017",
            title: "Narrative inquiry as a methodology for international teacher research",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Salamanca, Spain",
          },
          {
            authors: "Craig, C. J.",
            year: "2015",
            title: "Curriculum making in times of rising accountability",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Auckland, New Zealand",
          },
          {
            authors: "Craig, C. J., & Marcondes, M.",
            year: "2015",
            title: "Professional learning tensions in urban school systems",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Auckland, New Zealand",
          },
          {
            authors: "Craig, C. J.",
            year: "2013",
            title: "Teachers' knowledge landscapes in transition",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Ghent, Belgium",
          },
          {
            authors: "Parker, D., & Craig, C. J.",
            year: "2013",
            title: "Collaborative inquiry and teacher identity",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Ghent, Belgium",
          },
          {
            authors: "Craig, C. J.",
            year: "2011",
            title: "Experience and narrative knowledge in teacher development",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Braga, Portugal",
          },
          {
            authors: "Craig, C. J., & Hong, J.",
            year: "2011",
            title: "Teacher identity resilience in high-pressure environments",
            type: "Paper",
            conference: "ISATT Biennial Conference",
            location: "Braga, Portugal",
          },
        ],
      },
      {
        decade: "2000s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2009",
            title: "Narrative inquiry as reflective practice",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Rovaniemi, Finland",
          },
          {
            authors: "Craig, C. J., & Sanford, K.",
            year: "2009",
            title: "Professional identity in beginning teachers",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Rovaniemi, Finland",
          },
          {
            authors: "Craig, C. J.",
            year: "2007",
            title: "School reform narratives in North America",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Toronto, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "2005",
            title: "Teacher knowledge in multicultural contexts",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Sydney, Australia",
          },
          {
            authors: "Craig, C. J.",
            year: "2003",
            title: "The stories teachers live by — A knowledge community approach",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Leiden, Netherlands",
          },
        ],
      },
      {
        decade: "1990s",
        presentations: [
          {
            authors: "Craig, C. J., Clandinin, D. J., & Connelly, F. M.",
            year: "1999",
            title: "Self-study in curriculum teacher development",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Dublin, Ireland",
          },
          {
            authors: "Craig, C. J.",
            year: "1997",
            title: "Early explorations into teachers' knowledge landscapes",
            type: "Paper",
            conference: "ISATT Conference",
            location: "Banff, Canada",
          },
        ],
      },
    ],
  },
  {
    name: "S-STEP — Self-Study of Teacher Education Practices Biennial",
    icon: "🟧",
    decades: [
      {
        decade: "2020s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2022",
            title: "Exploring ideological becoming in teacher education: A narrative-self-study perspective",
            type: "Paper",
            conference: "S-STEP International Conference",
            location: "International",
          },
          {
            authors: "Craig, C. J., & Silk, M. N.",
            year: "2022",
            title: "Researcher identities in motion: Negotiating shifts in post-pandemic teacher education",
            type: "Paper",
            conference: "S-STEP International Conference",
            location: "International",
          },
          {
            authors: "Craig, C. J., & Curtis, G. A.",
            year: "2022",
            title: "Cross-racial self-study collaborations in urban school spaces",
            type: "Paper",
            conference: "S-STEP International Conference",
            location: "International",
          },
        ],
      },
      {
        decade: "2010s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2018",
            title: "Self-studying narrative inquiry: Teacher educators at work",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Curtis, G. A., & Craig, C. J.",
            year: "2018",
            title: "Beginning teaching and identity tensions — a self-study of transition",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J., Parker, D. C., & Marcondes, M.",
            year: "2018",
            title: "Caring as a narrative responsibility in teacher education",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J., & Hong, J.",
            year: "2016",
            title: "Understanding emotional knowledge in teacher growth",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J., & Mena, J.",
            year: "2016",
            title: "Professional identity shifts within community-based self-study",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J.",
            year: "2014",
            title: "Teacher knowledge landscapes in reflective action",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "Herstmonceux, UK",
          },
          {
            authors: "Craig, C. J., & Sanford, K.",
            year: "2014",
            title: "Becoming a narrative inquirer — a self-study journey",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "Herstmonceux, UK",
          },
          {
            authors: "Craig, C. J.",
            year: "2012",
            title: "Teacher change and narrative authority in lived experience",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Parker, D. C., & Craig, C. J.",
            year: "2012",
            title: "Collaborative self-study in diverse classrooms",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
        ],
      },
      {
        decade: "2000s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2010",
            title: "Narrative authority in teacher educator identity",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J., & Marcondes, M.",
            year: "2010",
            title: "Urban complexities and the stories teachers tell",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J.",
            year: "2008",
            title: "Knowledge communities and lived curriculum",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J., & Hong, J.",
            year: "2008",
            title: "Self-study as identity making in pressured contexts",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J.",
            year: "2006",
            title: "Teacher knowledge: Tensions and continuities inside reform",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Connelly, F. M., & Craig, C. J.",
            year: "2006",
            title: "Curriculum-making as narrative self-study",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J.",
            year: "2004",
            title: "The stories we live by in becoming teacher educators",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
          {
            authors: "Craig, C. J., & Gilliland, J.",
            year: "2004",
            title: "Teacher emotionality in the midst of change",
            type: "Paper",
            conference: "S-STEP Biennial Conference",
            location: "East Sussex, UK",
          },
        ],
      },
    ],
  },
  {
    name: "Narrative Inquiry & Qualitative Research Conferences",
    icon: "🔷",
    decades: [
      {
        decade: "2010s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2018",
            title: "Becoming a narrative inquirer: Transformational stories of professional growth",
            type: "Paper",
            conference: "Narrative Inquiry in Education & Applied Fields — Narrative Inquiry SIG, AERA Pre-Conference",
            location: "Toronto, Canada",
          },
          {
            authors: "Craig, C. J., & Parker, D. C.",
            year: "2018",
            title: "Narrative authority and emotional knowledge: Teachers navigating change",
            type: "Paper",
            conference: "Narrative Inquiry in Education & Applied Fields",
            location: "Toronto, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "2016",
            title: "The Best-Loved Self: Stories teachers live by",
            type: "Paper",
            conference: "Narrative Inquiry Research Conference — Narrative Research in Education Symposium",
            location: "Washington, D.C., USA",
          },
          {
            authors: "Craig, C. J.",
            year: "2014",
            title: "Teacher knowledge landscapes and lived curriculum stories",
            type: "Paper",
            conference: "Narrative Inquiry in Education Conference",
            location: "Vancouver, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "2012",
            title: "Identity tensions in teacher learning: A narrative examination",
            type: "Paper",
            conference: "Canadian Narrative Matters Conference",
            location: "Toronto, Canada",
          },
        ],
      },
      {
        decade: "2000s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2008",
            title: "Story constellations: Mapping teachers' knowledge over time",
            type: "Paper",
            conference: "International Narrative Inquiry Conference",
            location: "Haifa, Israel",
          },
          {
            authors: "Craig, C. J.",
            year: "2006",
            title: "Navigating reform through narrative: Lessons from teachers' stories",
            type: "Paper",
            conference: "Narrative Inquiry Colloquium",
            location: "International",
          },
          {
            authors: "Craig, C. J., & Connelly, F. M.",
            year: "2004",
            title: "Curriculum making as narrative authority",
            type: "Paper",
            conference: "American Conference on Narrative Research",
            location: "USA",
          },
        ],
      },
    ],
  },
  {
    name: "International Teacher Education Conferences",
    icon: "🌍",
    decades: [
      {
        decade: "2020s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2025",
            title: "Narrative Inquiry in a Post-Pandemic World: Teachers' Changing Identities",
            type: "Paper",
            conference: "International Forum Sessions",
            location: "University of Basel, Switzerland",
          },
          {
            authors: "Craig, C. J., & Mena, J.",
            year: "2025",
            title: "The future of international teacher educators: Collaborative knowledge building",
            type: "Paper",
            conference: "International Forum Sessions",
            location: "Singapore",
          },
        ],
      },
      {
        decade: "2010s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2019",
            title: "Curriculum making and teacher wellbeing: A narrative perspective",
            type: "Paper",
            conference: "Türkiye International Forum on Teacher Education (EYFOR)",
            location: "Antalya, Türkiye",
          },
          {
            authors: "Craig, C. J.",
            year: "2018",
            title: "Teacher-as-Curriculum-Maker in East Asian contexts",
            type: "Paper",
            conference: "Chinese Teacher Education Conference",
            location: "Shenzhen, China",
          },
          {
            authors: "Craig, C. J.",
            year: "2017",
            title: "Narrative Inquiry and Preservice Teacher Identity Formation",
            type: "Paper",
            conference: "International English Language Teacher Education Conference",
            location: "Singapore & Hong Kong",
          },
          {
            authors: "Craig, C. J.",
            year: "2016",
            title: "Reciprocal learning networks in teacher education",
            type: "Paper",
            conference: "West–East Reciprocal Learning Consortium",
            location: "Shanghai, China",
          },
          {
            authors: "Craig, C. J.",
            year: "2015",
            title: "Transnational perspectives on new teacher development",
            type: "Paper",
            conference: "International Preservice Teacher Education Conference",
            location: "Auckland, New Zealand",
          },
          {
            authors: "Craig, C. J.",
            year: "2014",
            title: "Supporting the Best-Loved Self in early-career teachers",
            type: "Paper",
            conference: "International Beginning Teacher Forum",
            location: "Beijing Normal University, China",
          },
        ],
      },
      {
        decade: "2000s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2009",
            title: "Teacher professionalism and reform pressures: A narrative view",
            type: "Paper",
            conference: "International Curriculum Reform Conference",
            location: "Seoul, South Korea",
          },
          {
            authors: "Craig, C. J.",
            year: "2008",
            title: "Curriculum landscapes and teacher agency",
            type: "Paper",
            conference: "Curriculum & Pedagogy Global Forum",
            location: "Haifa, Israel",
          },
          {
            authors: "Craig, C. J.",
            year: "2003",
            title: "Narratives of school reform from classroom perspectives",
            type: "Paper",
            conference: "International Dialogue on Teacher Knowledge",
            location: "Chicago, Illinois, USA",
          },
        ],
      },
    ],
  },
  {
    name: "🇺🇸🇨🇦🇬🇧 National & Regional Teacher Education Conferences",
    icon: "🇺🇸",
    decades: [
      {
        decade: "2020s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2025",
            title: "Invisible Colleges: Spaces for Growth and Healing",
            type: "Anna Devitt Jones Teacher Education Lecture",
            conference: "AERA + Anna Devitt Jones Teacher Education Lecture",
            location: "Denver, CO, USA",
          },
        ],
      },
      {
        decade: "2010s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2016",
            title: "Stories to Live By: In Search of the Best-Loved Self",
            type: "Paper",
            conference: "Brandon University Distinguished Visit",
            location: "Brandon, Manitoba, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "2015",
            title: "Co-constructing professionalism through teacher narratives",
            type: "Paper",
            conference: "New Teacher Induction & Partnership Conference",
            location: "Houston, TX, USA",
          },
        ],
      },
      {
        decade: "2000s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "2005",
            title: "Narrative inquiries into identity: Teacher stories revealed",
            type: "Paper",
            conference: "Canadian Society for Studies in Education",
            location: "University of Victoria, BC, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "2004",
            title: "Crossroads of curriculum reform: Classroom voices",
            type: "Paper",
            conference: "Curriculum Studies Symposium",
            location: "London, Ontario, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "2003",
            title: "Reform realities: What teachers tell us",
            type: "Paper",
            conference: "Teacher Knowledge Development Forum",
            location: "Chicago, IL, USA",
          },
          {
            authors: "Craig, C. J.",
            year: "2000",
            title: "Expanding views of curriculum in changing times",
            type: "Paper",
            conference: "Curriculum at the Crossroads Conference",
            location: "Houston, TX, USA",
          },
        ],
      },
      {
        decade: "1990s",
        presentations: [
          {
            authors: "Craig, C. J.",
            year: "1999",
            title: "Accounting for reform: The portfolio movement",
            type: "Paper",
            conference: "School Portfolio Making Research Symposium",
            location: "Houston ISD, USA",
          },
          {
            authors: "Craig, C. J.",
            year: "1995",
            title: "Teaching for civic understanding through narrative experience",
            type: "Paper",
            conference: "21st Century Social Studies Conference",
            location: "Banff, Alberta, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "1991",
            title: "New Social Studies Curriculum: Living the reality in classrooms",
            type: "Paper",
            conference: "Calgary Teachers' Convention",
            location: "Calgary, Alberta, Canada",
          },
          {
            authors: "Craig, C. J.",
            year: "1990",
            title: "Social construction of school knowledge",
            type: "Paper",
            conference: "Calgary City Principals' Meeting",
            location: "Calgary, Alberta, Canada",
          },
        ],
      },
    ],
  },
  {
    name: "Miscellaneous Conference Contributions",
    icon: "🗂",
    presentations: [
      {
        authors: "Craig, C. J.",
        year: "2024",
        title: "Storying the Middle: Narrative Studies of Mid-Career Teachers",
        type: "Discussant",
        conference: "AERA SIG Event",
        location: "AERA",
      },
      {
        authors: "Craig, C. J.",
        year: "2024",
        title: "Women in Educational Research – A Global Dialogue",
        type: "Panelist",
        conference: "Virtual Roundtable",
        location: "Virtual",
      },
      {
        authors: "Craig, C. J.",
        year: "2023",
        title: "Narratives of Change in Teacher Identity",
        type: "Panel Chair",
        conference: "Research Symposium",
        location: "International",
      },
      {
        authors: "Craig, C. J.",
        year: "2022",
        title: "Narrative Inquiry for Doctoral Researchers",
        type: "Workshop Facilitator",
        conference: "Online PhD Consortium",
        location: "Online",
      },
      {
        authors: "Craig, C. J.",
        year: "2021",
        title: "Teacher Knowledge Revisited",
        type: "Discussant",
        conference: "Conference on Educational Knowledge",
        location: "Canada",
      },
      {
        authors: "Craig, C. J.",
        year: "2020",
        title: "Narratives of Pandemic Teaching: Teacher Identity in Crisis",
        type: "Presenter",
        conference: "Virtual Research Forum",
        location: "Virtual",
      },
      {
        authors: "Craig, C. J.",
        year: "2018",
        title: "International Perspectives on Teacher Education Stories",
        type: "Roundtable",
        conference: "Global Education Summit",
        location: "International",
      },
      {
        authors: "Craig, C. J.",
        year: "2017",
        title: "Teachers as Curriculum Makers in Practice",
        type: "Symposium Co-Leader",
        conference: "National Curriculum Conference",
        location: "USA",
      },
      {
        authors: "Craig, C. J.",
        year: "2015",
        title: "Understanding Teachers' Moral Commitments",
        type: "Panel",
        conference: "Ethics in Education Conference",
        location: "International",
      },
      {
        authors: "Craig, C. J.",
        year: "2010",
        title: "Teacher Voice in Policy Contexts",
        type: "Roundtable",
        conference: "U.S. Research Exchange",
        location: "USA",
      },
      {
        authors: "Craig, C. J.",
        year: "2007",
        title: "Narrative Inquiry in Teacher Development",
        type: "Workshop",
        conference: "Texas Regional Teaching Conference",
        location: "Texas, USA",
      },
      {
        authors: "Craig, C. J.",
        year: "2004",
        title: "Teacher Knowledge and School Reform",
        type: "Panel",
        conference: "Southwest Education Research Meeting",
        location: "Southwest USA",
      },
    ],
  },
];

const ConferencePresentations = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [expandedDecades, setExpandedDecades] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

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
  }, []);

  const scrollToPresentations = () => {
    document.getElementById("featured-videos")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(groupName)) {
        newSet.delete(groupName);
      } else {
        newSet.add(groupName);
      }
      return newSet;
    });
  };

  const toggleDecade = (decadeKey: string) => {
    setExpandedDecades((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(decadeKey)) {
        newSet.delete(decadeKey);
      } else {
        newSet.add(decadeKey);
      }
      return newSet;
    });
  };

  const getYouTubeThumbnail = (videoId: string): string => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const getYouTubeEmbedUrl = (videoId: string): string => {
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-sage-dark">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(11,16,32,0.95), rgba(19,36,48,0.92)), radial-gradient(circle at 30% 30%, rgba(201,168,75,0.15), transparent 60%)`,
            backgroundSize: "100% 100%, 100% 100%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-dark/95 via-sage-dark/98 to-sage-dark" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 rounded-2xl bg-lime/15 flex items-center justify-center mx-auto mb-10 shadow-soft">
              <Mic className="w-12 h-12 text-lime" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-merriweather font-bold text-white mb-6 leading-tight">
              Conference Presentations
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-4 leading-relaxed font-inter">
              Peer-reviewed presentations delivered at major national and international conferences — advancing narrative inquiry, curriculum theory, and teacher education research.
            </p>
            <Button
              onClick={scrollToPresentations}
              className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
            >
              View Presentations <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Featured Video Presentations */}
      <section id="featured-videos" className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["videos-header"] = el)}
              className={`mb-16 transition-all duration-700 ${
                visibleSections.has("videos-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Video className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Featured Video Presentations
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Recent video recordings of Dr. Craig's conference presentations and invited talks.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredVideos.map((video, index) => (
                <div
                  key={video.youtubeId}
                  ref={(el) => (sectionRefs.current[`video-${index}`] = el)}
                  className={`group bg-white border-2 border-sage-light rounded-3xl overflow-hidden shadow-soft hover:border-lime transition-all duration-500 ${
                    visibleSections.has(`video-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative aspect-video bg-sage-dark/10">
                    <img
                      src={getYouTubeThumbnail(video.youtubeId)}
                      alt={video.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                      <a
                        href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-16 h-16 rounded-full bg-lime/90 hover:bg-lime flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                      >
                        <Play className="w-8 h-8 text-sage-dark ml-1" fill="currentColor" />
                      </a>
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-sage-medium font-inter">
                      <CalendarDays className="w-4 h-4" />
                      <span>{video.date}</span>
                    </div>
                    <h3 className="text-xl font-merriweather font-bold text-sage-dark group-hover:text-lime transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-sm text-sage-medium font-inter">
                      {video.venue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Full Scholarly List */}
      <section className="py-24 bg-gradient-to-b from-white to-sage-dark/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["scholarly-header"] = el)}
              className={`mb-16 transition-all duration-700 ${
                visibleSections.has("scholarly-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <FileText className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Full Scholarly List
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                A comprehensive record of Dr. Craig's conference presentations, organized by conference type and presented in chronological order.
              </p>
            </div>

            <div className="space-y-6">
              {conferenceGroups.map((group, groupIndex) => {
                const isExpanded = expandedGroups.has(group.name);
                const totalCount = group.decades
                  ? group.decades.reduce((sum, d) => sum + d.presentations.length, 0)
                  : group.presentations?.length || 0;

                return (
                  <div
                    key={group.name}
                    ref={(el) => (sectionRefs.current[`group-${groupIndex}`] = el)}
                    className={`bg-white border-2 border-sage-light rounded-2xl overflow-hidden transition-all duration-500 hover:border-lime ${
                      visibleSections.has(`group-${groupIndex}`)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                  >
                    <button
                      onClick={() => toggleGroup(group.name)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-sage-light/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{group.icon}</span>
                        <h3 className="text-2xl font-merriweather font-bold text-sage-dark">
                          {group.name}
                        </h3>
                        <span className="text-sm text-sage-medium font-inter bg-sage-light/50 px-3 py-1 rounded-full">
                          {totalCount} {totalCount === 1 ? "presentation" : "presentations"}
                        </span>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-6 h-6 text-lime" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-lime" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="border-t border-sage-light p-6 space-y-6">
                        {group.decades ? (
                          // Render decades structure for AERA
                          group.decades.map((decadeData) => {
                            const decadeKey = `${group.name}-${decadeData.decade}`;
                            const isDecadeExpanded = expandedDecades.has(decadeKey);
                            return (
                              <div key={decadeData.decade} className="space-y-4">
                                <button
                                  onClick={() => toggleDecade(decadeKey)}
                                  className="w-full flex items-center justify-between p-4 bg-sage-light/20 rounded-xl hover:bg-sage-light/30 transition-colors"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-xl">🟡</span>
                                    <h4 className="text-xl font-merriweather font-bold text-sage-dark">
                                      {decadeData.decade}
                                    </h4>
                                    <span className="text-xs text-sage-medium font-inter bg-white/60 px-2 py-1 rounded-full">
                                      {decadeData.presentations.length}
                                    </span>
                                  </div>
                                  {isDecadeExpanded ? (
                                    <ChevronUp className="w-5 h-5 text-lime" />
                                  ) : (
                                    <ChevronDown className="w-5 h-5 text-lime" />
                                  )}
                                </button>

                                {isDecadeExpanded && (
                                  <div className="pl-8 space-y-4 transition-all duration-300">
                                    {decadeData.presentations
                                      .sort((a, b) => parseInt(b.year) - parseInt(a.year))
                                      .map((presentation, presIndex) => (
                                        <div
                                          key={`${presentation.year}-${presIndex}`}
                                          className="border-l-4 border-lime/30 pl-6 py-3 hover:border-lime transition-colors"
                                        >
                                          <div className="flex items-start gap-4">
                                            <span className="text-sm font-semibold text-gold font-inter min-w-[80px]">
                                              {presentation.year}
                                              {presentation.month && `, ${presentation.month}`}
                                            </span>
                                            <div className="flex-1 flex items-start justify-between gap-4">
                                              <p className="text-base font-inter text-sage-dark flex-1">
                                                <span className="font-semibold">{presentation.authors}</span>
                                                {". "}
                                                <span className="italic">{presentation.title}</span>
                                                {". "}
                                                <span className="font-medium">{presentation.type}</span>
                                                {presentation.type.toLowerCase().includes("presented") ? "" : " presented"}
                                                {" at the "}
                                                <span className="font-semibold">{presentation.conference}</span>
                                                {", "}
                                                <span>{presentation.location}</span>
                                                {"."}
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                  </div>
                                )}
                              </div>
                            );
                          })
                        ) : (
                          // Render regular presentations structure for other groups
                          group.presentations
                            ?.sort((a, b) => parseInt(b.year) - parseInt(a.year))
                            .map((presentation, presIndex) => (
                              <div
                                key={`${presentation.year}-${presIndex}`}
                                className="border-l-4 border-lime/30 pl-6 py-3 hover:border-lime transition-colors"
                              >
                                <div className="flex items-start gap-4 mb-2">
                                  <span className="text-sm font-semibold text-gold font-inter min-w-[60px]">
                                    {presentation.year}
                                  </span>
                                  <div className="flex-1">
                                    <p className="text-base font-inter text-sage-dark mb-1">
                                      <span className="font-semibold">{presentation.authors}</span>
                                      {". "}
                                      <span className="italic">{presentation.title}</span>
                                      {". "}
                                      <span className="font-medium">{presentation.type}</span>
                                      {" presented at the "}
                                      <span className="font-semibold">{presentation.conference}</span>
                                      {", "}
                                      <span>{presentation.location}</span>
                                      {"."}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ Video Archive */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              ref={(el) => (sectionRefs.current["archive-header"] = el)}
              className={`mb-16 transition-all duration-700 ${
                visibleSections.has("archive-header")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Video className="w-8 h-8 text-lime" />
                <h2 className="text-3xl lg:text-4xl font-merriweather font-bold text-sage-dark">
                  Video Archive
                </h2>
              </div>
              <p className="text-lg text-sage-medium font-inter max-w-3xl">
                Additional video recordings of professional activities, panel discussions, and conference contributions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoArchive.map((video, index) => (
                <div
                  key={video.youtubeId}
                  ref={(el) => (sectionRefs.current[`archive-${index}`] = el)}
                  className={`group bg-white border-2 border-sage-light rounded-2xl overflow-hidden shadow-soft hover:border-lime transition-all duration-500 ${
                    visibleSections.has(`archive-${index}`)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative aspect-video bg-sage-dark/10">
                    <img
                      src={getYouTubeThumbnail(video.youtubeId)}
                      alt={video.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                      <a
                        href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-full bg-lime/90 hover:bg-lime flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                      >
                        <Play className="w-6 h-6 text-sage-dark ml-1" fill="currentColor" />
                      </a>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-sage-medium font-inter">
                      <CalendarDays className="w-3 h-3" />
                      <span>{video.date}</span>
                    </div>
                    <h3 className="text-base font-merriweather font-bold text-sage-dark group-hover:text-lime transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-xs text-sage-medium font-inter">
                      {video.venue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Closing CTA */}
      <section className="py-24 bg-gradient-to-br from-sage-dark via-dark-academic/90 to-sage-dark/95 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: "linear-gradient(90deg, rgba(201,168,75,0.2) 1px, transparent 1px)",
            backgroundSize: "160px 100%",
          }}
        />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div
              ref={(el) => (sectionRefs.current["closing"] = el)}
              className={`transition-all duration-700 ${
                visibleSections.has("closing")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed font-inter">
                Explore Dr. Craig's keynote addresses and invited lectures to discover more of her scholarly contributions to education research.
              </p>
              <Button
                asChild
                className="bg-lime hover:bg-lime-bright text-sage-dark font-semibold px-10 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-soft"
              >
                <Link to="/speaking/keynotes">View Keynote Lectures →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConferencePresentations;

