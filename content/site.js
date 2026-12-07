/**
 * ============================================================================
 * LAVANYA SACHAN PORTFOLIO — SINGLE CONTENT DATA FILE
 * ============================================================================
 * Edit ONLY this file to update text, links, skills, hackathons, projects,
 * certificates, activities, resume PDF path, and contact endpoint.
 *
 * CONTENT INTEGRITY RULES (Critical):
 * 1. Never invent awards, projects, certificates, hackathon results, dates,
 *    contact details, or skill proficiency percentages.
 * 2. Leave unknown fields as "To Be Updated" (or "" for URLs/media paths).
 * 3. Social/contact links and repository URLs render only when a real URL
 *    is provided here.
 * 4. Skill progress bars remain hidden unless you set `proficiency` to a
 *    number between 0 and 100.
 * ============================================================================
 */

window.SITE_CONTENT = {
  profile: {
    name: "Lavanya Sachan",
    initials: "LS",
    role: "BCA Student | Aspiring Software Developer",
    batch: "2025 - 28",
    tagline: "Turning Ideas Into Innovation Through Code.",
    heroIntro:
      "Building a strong foundation in computer applications, software engineering, and collaborative problem-solving—one project and hackathon at a time.",
    typingPhrases: [
      "BCA Student",
      "Aspiring Developer",
      "Hackathon Participant",
      "Tech Enthusiast",
      "Problem Solver"
    ],
    personalStatement:
      "Hello! I'm Lavanya Sachan, a BCA student from the 2025 - 28 batch. I am passionate about technology, programming, and innovation. I enjoy exploring new technologies, developing creative solutions, and participating in hackathons where I can transform ideas into meaningful projects.",
    aboutDetails: [
      "I am currently pursuing my Bachelor of Computer Applications (BCA) with a deep curiosity for how software systems work and how thoughtful engineering solves everyday challenges.",
      "Through my coursework, independent coding practice, and participation in two hackathons, I continue to strengthen my skills in programming, web development, teamwork, and clear communication.",
      "Looking ahead, my goal is to grow into a versatile software developer who builds reliable, accessible, and impactful applications while continuously learning emerging technologies."
    ],
    // Replace "" with a relative path like "assets/images/lavanya-profile.webp"
    photo: "assets/images/lavanya-profile.jpg",
    photoAlt: "Profile portrait of Lavanya Sachan, BCA Batch 2025 - 28 student",
    infoCards: [
      { label: "Degree", value: "BCA", placeholder: false },
      { label: "Batch", value: "2025 - 28", placeholder: false },
      { label: "Focus", value: "Software & Web Dev", placeholder: false },
      { label: "Hackathons", value: "2 Participations", placeholder: false }
    ]
  },

  // Supply real URLs/email/phone when ready. Empty values stay hidden or disabled with tooltip.
  social: {
    email: "lavi291124@gmail.com",
    phone: "9369111082",
    github: "https://github.com/Lavanya9506",
    linkedin: "https://www.linkedin.com/in/lavanya-sachan-15751b412/"
  },

  // Current + future education entries (vertical timeline scales automatically)
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      batch: "2025 - 28",
      status: "Currently Pursuing",
      institution: "PSIT College of Higher Education",
      university: "CSJMU",
      academicYear: "To Be Updated",
      achievements: "To Be Updated",
      placeholder: true,
      coursework: [
        "Programming Fundamentals",
        "Data Structures",
        "Database Management Systems",
        "Computer Networks",
        "Web Development",
        "Operating Systems"
      ]
    }
  ],

  // Proficiency is null by default (progress bar hidden). Set 0-100 only if desired.
  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      items: [
        { name: "C", icon: "terminal", proficiency: null },
        { name: "C++", icon: "cpu", proficiency: null },
        { name: "Java", icon: "coffee", proficiency: null },
        { name: "Python", icon: "braces", proficiency: null }
      ]
    },
    {
      category: "Web Development",
      icon: "globe",
      items: [
        { name: "HTML", icon: "fileCode", proficiency: null },
        { name: "CSS", icon: "palette", proficiency: null },
        { name: "JavaScript", icon: "sparkles", proficiency: null },
        { name: "Responsive Web Design", icon: "smartphone", proficiency: null }
      ]
    },
    {
      category: "Database",
      icon: "database",
      items: [
        { name: "MySQL", icon: "database", proficiency: null },
        { name: "DBMS Fundamentals", icon: "layers", proficiency: null }
      ]
    },
    {
      category: "Tools & Platforms",
      icon: "wrench",
      items: [
        { name: "Git", icon: "gitBranch", proficiency: null },
        { name: "GitHub", icon: "github", proficiency: null },
        { name: "VS Code", icon: "monitor", proficiency: null },
        { name: "Canva", icon: "penTool", proficiency: null }
      ]
    },
    {
      category: "Soft Skills",
      icon: "users",
      items: [
        { name: "Teamwork", icon: "users", proficiency: null },
        { name: "Communication", icon: "messageSquare", proficiency: null },
        { name: "Problem Solving", icon: "lightbulb", proficiency: null },
        { name: "Creativity", icon: "wand", proficiency: null },
        { name: "Leadership", icon: "compass", proficiency: null },
        { name: "Time Management", icon: "clock", proficiency: null }
      ]
    }
  ],

  // Two hackathon participations (referenced by Hero, About, Experience, Journey, and Resume)
  hackathons: [
    {
      id: "hackathon-01",
      label: "Hackathon 01",
      participationClaim: "Verified Hackathon Participation",
      name: "To Be Updated",
      year: "To Be Updated",
      teamName: "To Be Updated",
      projectName: "To Be Updated",
      role: "To Be Updated",
      technologies: ["To Be Updated"],
      problemStatement: "To Be Updated",
      solutionDeveloped: "To Be Updated",
      achievement: "To Be Updated",
      repoUrl: "",
      certificateImage: "",
      screenshots: [],
      teamPhotos: [],
      eventPhotos: [],
      placeholder: true
    },
    {
      id: "hackathon-02",
      label: "Hackathon 02",
      participationClaim: "Verified Hackathon Participation",
      name: "To Be Updated",
      year: "To Be Updated",
      teamName: "To Be Updated",
      projectName: "To Be Updated",
      role: "To Be Updated",
      technologies: ["To Be Updated"],
      problemStatement: "To Be Updated",
      solutionDeveloped: "To Be Updated",
      achievement: "To Be Updated",
      repoUrl: "",
      certificateImage: "",
      screenshots: [],
      teamPhotos: [],
      eventPhotos: [],
      placeholder: true
    }
  ],

  // Editable placeholder project slots (replace with completed projects when ready)
  projectCategories: [
    "All",
    "Web Development",
    "Java Projects",
    "Python Projects",
    "Academic Projects",
    "Hackathon Projects"
  ],
  projects: [
    {
      id: "proj-kshitiraksha",
      title: "Kshitiraksha",
      description:
        "Autonomous satellite-based change detection and geospatial intelligence platform transforming Earth observation imagery into explainable environmental alerts.",
      problem:
        "Traditional satellite monitoring requires GIS analysts to manually download large optical rasters, align imagery, mask clouds, and inspect surface changes by eye.",
      technologies: ["React", "TypeScript", "Python", "FastAPI", "OpenCV", "Leaflet", "AlgoKit"],
      features: [
        "Multi-spectral NDVI (vegetation) & NDWI (water) change detection",
        "OpenCV morphological noise filtering & GeoJSON vectorization",
        "Explainable 4-factor confidence scoring & dual-raster swipe review",
        "Interactive Leaflet GIS mapping & AlgoKit x402 verification"
      ],
      categories: ["Web Development", "Python Projects", "Hackathon Projects"],
      thumbnail: "assets/images/kshitiraksha-preview.jpg",
      thumbIcon: "globe",
      thumbLabel: "Satellite Geospatial Intelligence",
      githubUrl: "https://github.com/arpit0381/Kshitiraksha",
      demoUrl: "https://kshitiraksha.catalystxcrew.in/",
      placeholder: false
    }
  ],

  // Certificate types supported by filter tabs
  certificateTypes: [
    "All",
    "Programming Certificates",
    "Web Development Certificates",
    "Technical Workshops",
    "Hackathon Participation Certificates",
    "Online Courses",
    "Academic Achievements"
  ],
  certificates: [
    {
      title: "Build With Bharat 2.0 — Semi-Finalist",
      issuer: "CodeVerse & HackCulture (NIT Delhi)",
      date: "13–14 September 2026",
      type: "Hackathon Participation Certificates",
      description:
        "Certificate of Appreciation for active participation and qualifying as a Semi-Finalist at Build With Bharat 2.0 National-Level Hackathon at NIT Delhi under Team Catalyst Crew.",
      image: "assets/images/cert-build-with-bharat.jpg",
      verifyUrl: ""
    },
    {
      title: "YUVA AI For All",
      issuer: "TCS iON & IndiaAI",
      date: "06 Jul 2026",
      type: "Online Courses",
      description:
        "Completed the YUVA AI For All course offered by IndiaAI through TCS iON, building foundational awareness of artificial intelligence concepts and applications.",
      image: "assets/images/cert-yuva-ai.jpg",
      verifyUrl: ""
    },
    {
      title: "Python for Beginners",
      issuer: "Simplilearn SkillUP",
      date: "27 June 2026",
      type: "Programming Certificates",
      description:
        "Completed the Python for Beginners online course covering core Python syntax, programming logic, and problem-solving fundamentals (Certificate Code: 10399990).",
      image: "assets/images/cert-python-beginners.jpg",
      verifyUrl: ""
    },
    {
      title: "C Programming Basics",
      issuer: "Simplilearn SkillUP",
      date: "21 November 2025",
      type: "Programming Certificates",
      description:
        "Completed the C Programming Basics online course focused on foundational C syntax, control flow, and structured programming (Certificate Code: 9443302).",
      image: "assets/images/cert-c-basics.jpg",
      verifyUrl: ""
    }
  ],

  // Experience & Leadership: creative leadership roles and extracurricular involvement
  experience: {
    subtitle: "Creativity, Leadership, and Collaboration – Turning Ideas into Impact.",
    items: [
      {
        id: "exp-logix-club",
        position: "Joint Creative Head",
        organization: "Logix Club",
        organizationInitials: "LC",
        organizationUrl: "",
        logo: "assets/images/logix-club-logo.jpg",
        institution: "PSIT College of Higher Education",
        experienceType: "Creative Leadership",
        icon: "palette",
        date: "August 2026 – Ongoing",
        description:
          "Contributing to the creative vision and activities of Logix Club by supporting creative initiatives, brainstorming ideas, and collaborating with team members to develop engaging and visually appealing content.",
        responsibilities: [
          "Collaborating with the creative team.",
          "Supporting creative planning and execution.",
          "Contributing innovative ideas for club activities.",
          "Assisting in designing promotional and creative materials.",
          "Working with team members to maintain visual consistency."
        ],
        placeholderDate: false
      },
      {
        id: "exp-catalyst-crew",
        position: "Creative Head",
        organization: "Catalyst Crew",
        organizationInitials: "CC",
        organizationUrl: "",
        logo: "assets/images/catalyst-crew-logo.png",
        institution: "",
        experienceType: "Creative Leadership",
        icon: "sparkles",
        date: "26 September 2026 – Ongoing",
        description:
          "Taking responsibility for creative direction and contributing to the visual identity, creative planning, and presentation of initiatives undertaken by Catalyst Crew.",
        responsibilities: [
          "Leading creative brainstorming and ideation.",
          "Developing creative concepts and visual ideas.",
          "Coordinating creative activities with team members.",
          "Supporting branding and promotional designs.",
          "Encouraging creativity, innovation, and teamwork."
        ],
        placeholderDate: false
      }
    ]
  },

  interests: [
    {
      title: "Software Development",
      icon: "code",
      description: "Designing clean, maintainable code that turns concepts into dependable software."
    },
    {
      title: "Artificial Intelligence",
      icon: "cpu",
      description: "Exploring how intelligent systems and automation enhance modern applications."
    },
    {
      title: "Web Development",
      icon: "globe",
      description: "Crafting fast, responsive, and accessible user experiences for the modern web."
    },
    {
      title: "Problem Solving",
      icon: "lightbulb",
      description: "Breaking complex challenges into structured, logical, and testable steps."
    },
    {
      title: "Learning New Technologies",
      icon: "sparkles",
      description: "Continuously picking up new languages, tools, and engineering practices."
    },
    {
      title: "Innovation",
      icon: "rocket",
      description: "Experimenting with fresh ideas to build practical and creative digital solutions."
    },
    {
      title: "Team Collaboration",
      icon: "users",
      description: "Working alongside peers to brainstorm, build, and ship projects together."
    },
    {
      title: "Technology Communities",
      icon: "compass",
      description: "Connecting with fellow learners, builders, and mentors at tech events."
    }
  ],

  learningJourney: [
    {
      title: "Started BCA",
      summary: "Began Bachelor of Computer Applications (Batch 2025 - 28) to build a formal foundation in computer science.",
      details: "Focusing on core computing concepts, algorithmic thinking, and practical software labs."
    },
    {
      title: "Started Learning Programming",
      summary: "Built foundational problem-solving skills using C, C++, Java, and Python.",
      details: "Practicing syntax, control flow, modular functions, and data structure fundamentals."
    },
    {
      title: "Explored Web Development",
      summary: "Started building responsive interfaces with HTML, CSS, and JavaScript.",
      details: "Learning semantic HTML, modern CSS layouts, accessibility, and interactive DOM scripting."
    },
    {
      title: "Participated in First Hackathon",
      summary: "Experienced rapid ideation, collaboration, and prototyping in a team hackathon.",
      details: "Strengthened teamwork, communication, and building under real time constraints."
    },
    {
      title: "Participated in Second Hackathon",
      summary: "Applied lessons learned in a second collaborative hackathon experience.",
      details: "Focused on clearer problem framing, modular implementation, and collaborative delivery."
    },
    {
      title: "Built Academic and Personal Projects",
      summary: "Applying programming and web concepts through ongoing coursework and practice builds.",
      details: "Ongoing coursework, coding practice, and hands-on technical exploration."
    },
    {
      title: "Future Learning Goals",
      summary: "Deepening full-stack engineering skills, contributing to open source, and building real-world software.",
      details: "Exploring software architecture, database design, cloud deployment, and collaborative development."
    }
  ],

  resume: {
    // Place your PDF in assets/resume/Lavanya_Sachan_Resume.pdf and set the path below
    pdfPath: "",
    downloadFileName: "Lavanya_Sachan_Resume.pdf",
    professionalSummary:
      "Motivated BCA student (Batch 2025 - 28) at PSIT College of Higher Education (CSJMU) and aspiring software developer with a foundation in C, C++, Java, Python, HTML, CSS, JavaScript, and MySQL. Experienced in creative leadership with Logix Club and Catalyst Crew, and Build With Bharat 2.0 National-Level Hackathon Semi-Finalist."
  },

  contact: {
    message:
      "Have an interesting idea, project, or opportunity? I'd love to connect and collaborate!",
    // Configure a form backend endpoint (e.g. Formspree, Web3Forms, or /api/contact)
    endpoint: "",
    rateLimitSeconds: 30
  },

  footer: {
    tagline: "Designed with creativity, powered by curiosity, and built with passion."
  },

  seo: {
    title: "Lavanya Sachan | BCA Student & Aspiring Software Developer",
    description:
      "Portfolio of Lavanya Sachan (BCA Batch 2025 - 28) — Turning Ideas Into Innovation Through Code. Explore skills, hackathon experiences, achievements, and resume.",
    canonicalUrl: "",
    ogImage: "assets/images/og-cover.svg"
  }
};
