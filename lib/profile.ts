export const scholar = "https://scholar.google.com/citations?user=ouSJ7T4AAAAJ&hl=ko";
export const cv = "/CV-jinmolee.pdf";
export const socialLinks = [
  { label: "Email", href: "mailto:jinmo.lee@nums.world", icon: "fa-solid fa-envelope" },
  { label: "Google Scholar", href: scholar, icon: "ai ai-google-scholar" },
  { label: "GitHub", href: "https://github.com/morcellinus", icon: "fa-brands fa-github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jinmo-lee-3b5115253/", icon: "fa-brands fa-linkedin" },
  { label: "CV", href: cv, icon: "ai ai-cv" },
];
export const alphaXiv = "https://www.alphaxiv.org/@jinmo-lee";

export type Publication = {
  id: string;
  year: number;
  type: "Conference" | "Preprint" | "Tech Report" | "Journal";
  badge: string;
  conference?: string;
  title: string;
  authors: string[];
  venue: string;
  supplement?: string;
  note?: string;
  contribution?: { symbol: string; names: string[]; label: string };
  paper?: string;
  review?: string;
  code?: string;
  weights?: string;
  keywords?: string;
};

const iclr = {
  type: "Conference",
  year: 2027,
  badge: "ICLR",
  conference: "https://iclr.cc/Conferences/2027",
  venue: "In International Conference on Learning Representations (ICLR)",
} as const;

const causiloCode = "https://github.com/nums-ai/causilo";

// Keep existing fragment IDs so links to /research/#p1 etc. still resolve after acceptance.
export const publications: Publication[] = [
  {
    ...iclr,
    id: "p2",
    title: "Tabular In-Context Learning for Structural Generalization in Molecular Property Prediction",
    authors: ["Jinmo Lee", "Dooho Lee", "Minho Jeong", "Jaemin Yoo"],
    paper: "https://arxiv.org/abs/2609.38744",
    review: "https://openreview.net/forum?id=xwnxpBcsr1",
    keywords: "MolRIFT MolPAIR Molecular Property Prediction under Structural Shift with Tabular Foundation Models",
  },
  {
    ...iclr,
    id: "p1",
    title: "Scalable Graph In-Context Learning with Stronger Predictive Performance",
    authors: ["Dooho Lee", "Jinmo Lee", "Minho Jeong", "Kijung Shin", "Jaemin Yoo"],
    paper: "https://arxiv.org/abs/2609.37057",
    review: "https://openreview.net/forum?id=lDH9P2ZZ4i",
    code: "https://github.com/nums-ai/ephris",
    keywords: "Ephris Message Passing Does More with Less for In-Context Learning on Graphs",
  },
  {
    id: "c1", year: 2027, type: "Conference", badge: "WSDM",
    conference: "https://www.wsdm-conference.org/2027/",
    code: "https://github.com/morcellinus/Relation-wise-Predictive-Informativeness",
    supplement: "https://github.com/morcellinus/Relation-wise-Predictive-Informativeness/blob/main/docs/WSDM2027-supplementary.pdf",
    title: "Beyond Homophily: Relation-wise Predictive Informativeness for Heterogeneous Graph Message Passing",
    authors: ["Jinmo Lee", "Doyun Choi", "Minho Jeong", "Jaemin Yoo"],
    venue: "In ACM International Conference on Web Search and Data Mining (WSDM), Main Conference",
  },
  {
    id: "t2", year: 2026, type: "Tech Report", badge: "Tech Report",
    title: "Causilo 1.5 Technical Report",
    authors: ["Minho Jeong", "Jinmo Lee", "Yoonseop Choi", "Gadisa Firisa", "Jaeyoung Jang",
      "Sangjoon Lee", "Jongrak Park", "Minyong Cho", "Dooho Lee", "Jaemin Yoo"],
    venue: "Technical Report",
    contribution: { symbol: "†", names: ["Minho Jeong", "Jinmo Lee", "Dooho Lee"], label: "Core Model Development" },
    paper: "https://arxiv.org/abs/2612.08668",
    code: causiloCode,
    weights: "https://huggingface.co/nums-ai/causilo-1.5",
  },
  {
    id: "p4", year: 2026, type: "Preprint", badge: "arXiv",
    title: "Distillation of Tabular Foundation Models into Efficient Predictors",
    authors: ["Minho Jeong", "Dooho Lee", "Jinmo Lee", "Jaemin Yoo"],
    venue: "arXiv preprint",
    paper: "https://arxiv.org/abs/2610.01435",
  },
  {
    id: "p3", year: 2026, type: "Preprint", badge: "arXiv",
    title: "NodeGround: A Node Classification Benchmark in the Graph Foundation Model Era",
    authors: ["Jinmo Lee", "Dooho Lee", "Minho Jeong", "Jaemin Yoo"],
    venue: "arXiv preprint",
    contribution: { symbol: "*", names: ["Jinmo Lee", "Dooho Lee", "Minho Jeong"], label: "Equal contribution" },
    paper: "https://arxiv.org/abs/2609.39673",
  },
  {
    id: "t1", year: 2026, type: "Tech Report", badge: "Tech Report",
    title: "Causilo Technical Report",
    authors: ["Minyong Cho", "Minho Jeong", "Dooho Lee", "Jinmo Lee", "Jaemin Yoo"],
    venue: "Technical Report",
    contribution: { symbol: "*", names: ["Minyong Cho", "Minho Jeong", "Dooho Lee", "Jinmo Lee", "Jaemin Yoo"], label: "Equal contribution" },
    paper: "https://arxiv.org/abs/2609.22866",
    code: causiloCode,
    weights: "https://huggingface.co/nums-ai/causilo",
  },
  {
    id: "w1", year: 2026, type: "Conference", badge: "ICML FMSD",
    conference: "https://icml.cc/virtual/2026/71544",
    title: "Bounded Context Management for Tabular Foundation Models on Stream Learning",
    authors: ["Jinmo Lee", "Doyun Choi", "Moongi Choi", "Jaemin Yoo"],
    venue: "In 2nd ICML Workshop on Foundation Models for Structured Data (FMSD)",
    note: "Spotlight Oral (top 5%)",
    paper: "https://arxiv.org/abs/2606.18677",
    code: "https://github.com/morcellinus/CURE-ICML-FMSD",
    keywords: "CURE",
  },
  {
    id: "j2", year: 2025, type: "Journal", badge: "J. Big Data",
    title: "We Know Who Wins: Graph-Oriented Approaches of Passing Networks for Predictive Football Match Outcomes",
    authors: ["Jinmo Lee", "Eunil Park", "Angel P. del Pobil"],
    venue: "Journal of Big Data 12(1), 147 (SCIE)",
    paper: "https://doi.org/10.1186/s40537-025-01203-9",
  },
  {
    id: "j1", year: 2023, type: "Journal", badge: "Telemat. Inform.",
    title: "D-HRSP: Dataset of Helpful Reviews for Service Providers",
    authors: ["Jinmo Lee", "Eunil Park"],
    venue: "Telematics and Informatics 82, 102001 (SSCI)",
    paper: "https://doi.org/10.1016/j.tele.2023.102001",
  },
];

// MolRIFT, Causilo 1.5, and Beyond Homophily, in homepage order.
export const selectedPapers = ["p2", "t2", "c1"].map((id) => publications.find((p) => p.id === id)!);

export const awards = [
  {
    "title": "AI Seoul Tech Research Scholarship",
    "date": "Jun. 2026",
    "detail": "KRW 40 million."
  },
  {
    "title": "2nd Place, Daishin Investment & Securities AI with ESG Contest",
    "date": "Aug. 2022",
    "detail": "Built a multilingual BERT fine-tuning pipeline for automatic classification of ESG press releases."
  },
  {
    "title": "1st Place, NH Investment & Securities Big Data Contest",
    "date": "Nov. 2021",
    "detail": "Designed and implemented an algorithm to map trending topics to relevant stocks."
  },
  {
    "title": "1st Place, KOPIS Big Data Contest",
    "date": "Sep. 2021",
    "detail": "Conducted spatial statistical analysis of performance districts to support niche genre revitalization."
  },
  {
    "title": "Sungkyunkwan Academic Excellence Scholarship",
    "date": "2019–2022",
    "detail": "Full tuition."
  }
];

export const talks = [
  {
    "title": "Bounded Context Management for Tabular Foundation Models on Stream Learning",
    "event": "ICML 2026 FMSD Workshop",
    "date": "Jul. 2026",
    "detail": "Spotlight Oral (top 5%) · Seoul, South Korea",
    "url": "https://icml.cc/virtual/2026/71544"
  },
  {
    "title": "LLM KV Cache Eviction & Tabular Foundation Models on Stream Learning",
    "event": "Samsung AI Young Leader Data Seminar",
    "date": "Jul. 2026",
    "detail": "Virtual",
    "url": null
  }
];

export const teaching = [
  {
    "institution": "Seoul National University",
    "code": "M1522.001400",
    "title": "Introduction to Data Mining",
    "date": "Spring 2026"
  },
  {
    "institution": "KAIST",
    "code": "EE412",
    "title": "Introduction to Big Data Analysis",
    "date": "Fall 2025"
  },
  {
    "institution": "Sungkyunkwan University",
    "code": "AAI2021",
    "title": "Computational Thinking, Programming, and Applications",
    "date": "Spring 2023"
  },
  {
    "institution": "Sungkyunkwan University",
    "code": "CHS7003-I1",
    "title": "Artificial Intelligence Applications",
    "date": "Fall 2021, Spring 2022"
  }
];
