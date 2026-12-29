// --- cliUtils.ts ---
export const personalData = () => [
  "👋 Hi, I'm Vittesh Arora.",
  "Full Stack Developer | MERN Stack Specialist | Problem Solver | AI Agent Developer",
  "I build fast, scalable & meaningful web experiences.",
  "As a Full Stack Developer, I build scalable web and mobile apps with clean engineering and user-first design.",
  "Beyond the stack, I work in agentic AI — LangChain, LangGraph, RAG, tool calling, and MCP — to build intelligent, context-aware workflows."
];
  
  export const getWhatIDo = () => `
  WHAT I DO
  =========
  
  As a Full Stack Developer, I blend logic and design to build scalable and user-focused products. My work spans multiple disciplines:
  
  1. SOFTWARE ENGINEERING
     Experience in building scalable and efficient software systems with modern engineering practices.
  
  2. AGENTIC AI
     Designing intelligent agents and workflows with LangChain, LangGraph, RAG, tool calling, and MCP — from retrieval-augmented pipelines to autonomous, context-aware applications.
  
  3. WEB DEVELOPMENT
     Proficient in crafting responsive, dynamic websites and web apps using React, Next.js, and modern tooling.
  
  4. FRONTEND
     Skilled in creating intuitive, accessible user interfaces with pixel-perfect design and interactivity.
  
  5. BACKEND
     Capable of building REST APIs, handling databases, and managing server-side logic using Node.js and Supabase.
  `;
  
  export const getProjectDetails = (name: string): string[] => {
    const projects: Record<string, string[]> = {
      sanchaya: [
        `Sanchaya (Sustainable Retail Supply Chain Optimizer)`,
        `→ Full-stack supply chain platform to reduce food spoilage via demand forecasting and replenishment simulation`,
        `→ Built using React Native, React.js, Express.js, Node.js, PostgreSQL, AWS, Firebase, Facebook Prophet`,
        ``,
        `Features:`,
        `- Median-ensemble forecaster (Prophet + moving-average baselines)`,
        `- FIFO shelf-life simulation`,
        `- React Native app and React.js dashboard`,
        `- JWT-secured model runs with input validation and rate limiting`,
        `- 35 tests with GitHub Actions CI`,
        ``,
        `Highlights:`,
        `- Cut spoilage 62% vs. Prophet alone on 20 held-out products at a 95% fill rate`,
        `- Cut spoilage 85% vs. static deliveries`,
        `- Deployed on AWS EC2 with PostgreSQL on Amazon RDS and a Firebase-hosted frontend`,
        `- Live Link:`,
        `  https://sanchaya-web.web.app/`,
      ],
      carbonmitra: [
        `CARBONMITRA (Web App)`,
        `→ Web Application to Help Coal Mines Achieve Carbon Neutrality`,
        `→ Built using React.js, Node.js, Express.js, MongoDB, OpenAI API`,
        ``,
        `Features:`,
        `- Quantify carbon emissions with precision`,
        `- Tailored carbon neutrality strategies`,
        `- Data visualization for actionable insights`,
        `- Operational efficiency monitoring`,
        `- Compliance tracking and reporting`,
        ``,
        `Highlights:`,
        `- Aligned with India's Net Zero mission`,
        `- Scalable MERN Stack architecture`,
        `- AI-powered recommendations`,
        `- Real-time emissions tracking`
      ],
      echoes: [
        `Echoes (Mobile App)`,
        `→ AI-Powered Landmark Exploration App`,
        `→ Built using React Native, GPT-4, Google Maps API, MongoDB, OpenAI API`,
        ``,
        `Features:`,
        `- GPS-aware app generating real-time, site-specific landmark stories with GPT-4 and geolocation`,
        `- Google Maps API and MongoDB for live tracking and personalized travel logs`,
        `- AI response caching layer to reduce redundant OpenAI API calls`,
        `- Gamification: quizzes, badges, and nearby-landmark detection`,
        `- Location-based backend APIs for scalable content delivery`,
        ``,
        `Highlights:`,
        `- Caching strategies that improve response efficiency`,
        `- Optimized database query design`,
        `- Quizzes, badges, and nearby-landmark detection`,
        `- Personalized travel logs from live location tracking`
      ],
      cookie: [
        `Cookie (AI Chatbot)`,
        `→ AI Chatbot for College FAQs and Automation`,
        `→ Built using MERN Stack, Power Virtual Agents, SharePoint`,
        ``,
        `Features:`,
        `- Handles 100+ FAQs`,
        `- Context-aware conversation`,
        `- Dynamic knowledge base`,
        `- Real-time updates`,
        ``,
        `Highlights:`,
        `- Streamlined admin workflows`,
        `- Highly scalable`,
        `- SharePoint secured`,
        `- Personalized responses`
      ],
      flex: [
        `Flex (Mobile App)`,
        `→ AI-Powered Fitness and Nutrition Tracker`,
        `→ Built using React Native, Node.js, Express.js, MongoDB, OpenAI API`,
        ``,
        `Features:`,
        `- Personalized workout and diet plans`,
        `- AI calorie & water intake tracker`,
        `- Equipment-aware fitness routines`,
        `- Clean mobile-first design`,
        ``,
        `Highlights:`,
        `- Real-time AI health feedback`,
        `- Offline-first support`,
        `- Tailored for multiple body types`,
        `- Built with full MERN architecture`
      ],
      aurex: [
        `Aurex (Stock Portfolio Intelligence Platform)`,
        `→ Full-stack portfolio intelligence platform with Go (Gorilla Mux) REST APIs, Angular/TypeScript frontend, and PostgreSQL`,
        `→ Built using Go, Angular, PostgreSQL, TypeScript, Python, Docker, Cypress`,
        ``,
        `Features:`,
        `- JWT-based authentication`,
        `- Layered API architecture separating routing, business logic, and data access`,
        `- Normalized PostgreSQL schema for portfolios and holdings`,
        `- Python-based ML microservice for portfolio analytics`,
        `- Go unit tests and Cypress end-to-end tests`,
        ``,
        `Highlights:`,
        `- Clean modular design for independent testing and maintainability`,
        `- Containerized services with Docker`,
        `- CI/CD pipeline with Go unit tests and Cypress end-to-end tests`,
        `- GitHub:`,
        `  https://github.com/aroravittesh/wealthscope`,
      ]
    };
  
    return projects[name.toLowerCase()] || ["❌ Project not found. Try: sanchaya, carbonmitra, echoes, cookie, flex, or aurex."];
  };
  
  
  export const skills = () => [
    'Languages: C++, JavaScript, TypeScript, Python, Java, Go',
    'Frameworks: React.js, React Native, Node.js, Express.js, Next.js, Angular, Tailwind',
    'Databases: MySQL, MongoDB, PostgreSQL',
    'Cloud & Tools: AWS, GCP, Git, GitHub, VS Code, Postman, MS Office',
    'AI & Agentic Systems: LangChain, LangGraph, RAG, AI Agents, Tool Calling, MCP',
    'Expertise: DSA, OOPS, SE, OS, REST APIs, ML Basics'
  ];
  
  export const experience = () => [
    '💼 Software Developer Intern — RePut.ai',
    'Bengaluru, Karnataka, India | June 2026 – August 2026',
    '',
    '• Engineered an enterprise carbon accounting platform for Scope 1–3 emissions tracking with Angular dashboards featuring plant-wise analytics, scope breakdowns, multi-facility management, and sustainability reporting.',
    '• Designed and maintained 100+ REST API endpoints using Node.js, Express.js, and PostgreSQL for multi-tenant operations, JWT/MFA authentication, role-based access control, and AWS S3/SES integrations.',
    '• Delivered ESG compliance capabilities (BRSR, GRI, TCFD, SASB, CBAM, PCF) with AI-powered emission-factor enrichment via OpenAI, anomaly detection, hotspot analysis, and automated forecasting workflows.'
  ];

  export const education = () => [
    '🎓 MS in Computer Science',
    'University of Florida — January 2026 to December 2027',
    'Gainesville, Florida, United States',
    'GPA: 3.9',
    '',
    '🎓 B.Tech in Computer Science Engineering',
    'Bennett University — Sep 2022 to Jun 2026',
    'Greater Noida, UP, India',
    'CGPA: 8.52',
    '',
    'Solved 380+ questions on LeetCode, TUF+, and GFG'
  ];  
  
  export const extras = () => [
    'FullStack BU – Core Member & Mentor',
    'Bennett University | February 2023 – January 2025',
    'Organized i-Cosmic, coordinated developer workshops and hackathon events for 500+ attendees, and mentored juniors on React.js and Node.js'
  ];
  
  export const contact = () => [
    '📧 Email: vittesharora04@gmail.com',
    '📱 Phone: +91-9460947980, +1 (352) 301-5269',
    '📍 Gainesville, Florida, United States'
  ];
  