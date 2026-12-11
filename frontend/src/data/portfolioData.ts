export const portfolioData = {
  profile: {
    name: "Trishna Paswan",
    role: "AI Developer | Full Stack Developer",
    location: "Greater Noida, India",
    education: "B.Tech in Computer Science & Engineering, Bennett University (2024–2028)",
    mission:
      "Building practical AI-powered products and full-stack systems through software engineering, automation, and machine learning.",
    email: "trishnapaswan.dev@gmail.com",
    github: "https://github.com/trishna-paswan",
    linkedin: "https://linkedin.com/in/trishna-paswan",
    leetcode: "https://leetcode.com/TrishnaPaswan",
    resume:
      "https://drive.google.com/file/d/1-Zwt3hag0z2vPHJE6t1k2doj7PpNY-aH/view?usp=sharing",
  },

  experience: [
    {
      id: 1,
      role: "Software Engineering Intern",
      organization: "Zolytics",
      period: "Jun 2026 – Aug 2026",
      type: "Stipend-Based Internship",
      description:
        "Worked on business-process automation and software integrations using the Zoho ecosystem.",
      highlights: [
        "Worked with Zoho Books and Zoho CRM workflows.",
        "Contributed to API integrations and process optimization.",
        "Worked on Zoho Campaigns and Tally-to-Zoho automation workflows.",
      ],
      technologies: ["Zoho Books", "Zoho CRM", "REST APIs", "Automation"],
    },
    {
      id: 2,
      role: "AI Video Content Intern",
      organization: "Minus Comfort",
      period: "Jun 2026 – Sep 2026",
      type: "Stipend-Based Internship",
      description:
        "Created AI-generated video content for social platforms, with a focus on content strategy and audience engagement.",
      highlights: [
        "Produced AI-assisted short-form video content.",
        "Explored content formats and creative approaches for audience engagement.",
        "Contributed to improving content visibility through AI-enabled workflows.",
      ],
      technologies: ["Generative AI", "AI Video Tools", "Content Strategy"],
    },
    {
      id: 3,
      role: "Research Intern – AI & Python",
      organization: "NIT Delhi",
      period: "Jun 2026",
      type: "Research Internship",
      description:
        "Worked on AI- and Python-oriented research activities under faculty guidance.",
      highlights: [
        "Explored research-oriented applications of Python and artificial intelligence.",
        "Worked in an academic research environment under faculty mentorship.",
      ],
      technologies: ["Python", "Artificial Intelligence", "Research"],
    },
  ],

  projects: [
    {
      id: 1,
      title: "OmniAI",
      subtitle: "Multi-Functional AI Automation & Extraction Platform",
      description:
        "A centralized AI portal utilizing NLP models and browser automation tools to automate paperless document processing, scoring, and text verification workloads.",
      tech: ["Python", "Flask", "Playwright", "NLP", "spaCy"],
      features: [
        "Google Form AutoFilling based on document text vectors.",
        "Resume Analysis & ATS grading matching job parameters.",
        "Plagiarism detection matching semantic similarity models.",
        "Intelligent text extraction and entity recognition engines.",
      ],
      stats: [
        { label: "Accuracy", value: "94.8%" },
        { label: "Parsing Rate", value: "850 doc/min" },
        { label: "ATS Matching", value: "Cosine Similarity" },
      ],
      github: "https://github.com/trishna-paswan/OmniAI",
      telemetry: {
        endpoint: "/api/v1/extract",
        responseTime: "340ms",
        load: "0.24 CPU/t",
        lines: "2,430 lines",
      },
    },
    {
      id: 2,
      title: "CodeArena",
      subtitle: "Sandbox-based Coding Platform & Evaluation Engine",
      description:
        "A secure, containerized sandbox evaluation engine that executes code against user-defined tests and handles real-time submissions.",
