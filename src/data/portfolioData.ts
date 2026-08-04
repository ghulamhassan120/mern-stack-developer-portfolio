import {
  Project,
  SkillCategory,
  Service,
  Experience,
  Education,
  Certificate,
  Testimonial,
  BlogPost,
  GithubStatsData
} from '../types';

export const DEVELOPER_INFO = {
  name: "GHULAM HASSAN",
  title: " Full Stack MERN Developer",
  shortBio: "Architecting high-scale MERN applications, ultra-fast APIs, and AI-powered enterprise platforms with 99.9% uptime and luxury user experiences.",
  location: "San Francisco, CA & Remote Worldwide",
  email: "ghulamhassan.dev6@gmail.com",
  whatsapp: "03463628863",
  github: "https://github.com/ghulamhassan120",
  linkedin: "https://linkedin.com/in/ghulamhassan190",
  upwork: "https://upwork.com/freelancers/alexriveramern",
  fiverr: "https://fiverr.com/alexrivera_dev",
  // twitter: "https://x.com/alexrivera_dev",
  profileImage: "/src/assets/images/1.png",
  experienceYears: 7,
  completedProjects: 120,
  happyClients: 48,
  clientSatisfaction: "99.8%",
  hourlyRate: "$65/hr - $90/hr",
  availability: "Available for Q3/Q4 Contracts & Advisory",
  resumeUrl: "#resume",
};

export const PROJECTS: Project[] = [
  {
    id: "nexus-commerce",
    title: "Nexus Commerce Pro",
    subtitle: "Enterprise Headless MERN E-Commerce Platform",
    category: "E-Commerce",
    description: "Ultra-fast headless MERN e-commerce engine with Redis caching, Stripe Webhooks, real-time order tracking, and sub-100ms API response times.",
    longDescription: "Nexus Commerce Pro is an enterprise-grade e-commerce application engineered from the ground up using the MERN stack. It features microservices for inventory and payment processing, atomic Redis caching for high traffic spikes, sub-second product searches powered by MongoDB Atlas Search, and an integrated admin telemetry dashboard.",
    featured: true,
    image: "/src/assets/images/nexus_ecommerce_preview_1785833157114.jpg",
    techStack: ["React 19", "Node.js", "Express", "MongoDB", "Redis", "Stripe", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/alexrivera-dev/nexus-commerce-pro",
    liveUrl: "https://nexus-commerce.demo.app",
    metrics: [
      { label: "Lighthouse Score", value: "99/100" },
      { label: "API Latency", value: "< 45ms" },
      { label: "Monthly Revenue Handled", value: "$1.4M+" }
    ],
    features: [
      "Headless MERN Architecture with GraphQL & REST API endpoints",
      "Stripe payment gateway with webhook verification & auto-invoicing",
      "Real-time inventory synchronization across multi-warehouse setups",
      "Elastic search filtering with MongoDB Atlas Search & Redis memoization",
      "Role-based Access Control (RBAC) Admin Dashboard with live sales charts"
    ],
    challenges: "Handling thousands of concurrent checkout requests during flash sales without database locks or duplicate payment attempts.",
    solution: "Implemented Redis distributed locks and transactional MongoDB operations with idempotency keys on payment webhooks.",
    likes: 342,
    architectureDiagram: ["React Client", "Express API Gateway", "Redis Memory Cache", "MongoDB Atlas Cluster", "Stripe Microservice"],
    simulatedPreviewType: "ecommerce"
  },
  {
    id: "omnibot-ai-saas",
    title: "OmniBot AI SaaS",
    subtitle: "Multimodal AI Assistant & Document Intelligence",
    category: "AI & Cloud",
    description: "Enterprise MERN SaaS platform leveraging Gemini 2.5 Flash for PDF analysis, voice synthesis, live code execution, and real-time streaming chat.",
    longDescription: "OmniBot AI empowers businesses to turn raw data, documents, and customer tickets into actionable intelligence. Built with React 19 and Node.js, it streams AI responses chunk-by-chunk over Server-Sent Events (SSE), supports workspace team collaboration, and handles multi-modal inputs.",
    featured: true,
    image: "/src/assets/images/ai_saas_dashboard_preview_1785833254430.jpg",
    techStack: ["React 19", "Gemini API", "Express", "Node.js", "MongoDB", "WebSockets", "Tailwind CSS", "Docker"],
    githubUrl: "https://github.com/alexrivera-dev/omnibot-ai-saas",
    liveUrl: "https://omnibot-ai.demo.app",
    metrics: [
      { label: "Active Tokens/Day", value: "12.5M+" },
      { label: "Streaming Speed", value: "140 wpm" },
      { label: "User Retention", value: "88%" }
    ],
    features: [
      "Gemini 2.5 Flash integration with custom system instruction prompts",
      "RAG document search with Vector Embeddings stored in MongoDB",
      "Real-time streaming response engine over SSE (Server-Sent Events)",
      "Team organization workspaces with usage quotas & billing management",
      "Export chat conversations to PDF, Markdown, or JSON formats"
    ],
    challenges: "Managing streaming tokens gracefully in React without triggering infinite re-renders or dropped frames.",
    solution: "Designed a custom streaming state reducer with chunk batching and throttled UI buffer flushing.",
    likes: 512,
    architectureDiagram: ["React 19 UI", "SSE Streaming Gateway", "Node.js Controller", "Gemini AI Engine", "MongoDB Vector Store"],
    simulatedPreviewType: "saas"
  },
  {
    id: "healthsync-telemed",
    title: "HealthSync Portal",
    subtitle: "MERN Hospital & Telemedicine Management",
    category: "MERN Full Stack",
    description: "HIPAA-compliant telemedicine platform featuring real-time WebRTC video calls, patient EMR records, doctor scheduling, and automated prescription generation.",
    longDescription: "HealthSync revolutionizes healthcare delivery by bridging patients and doctors through secure digital consultations. Built using MongoDB Mongoose models, Node Express backend, and React client, it supports instant appointment booking, digital prescriptions, and encrypted chat.",
    featured: false,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    techStack: ["React 19", "WebRTC", "Express", "Node.js", "MongoDB", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/alexrivera-dev/healthsync-telemedicine",
    liveUrl: "https://healthsync-med.demo.app",
    metrics: [
      { label: "Consultations Completed", value: "45,000+" },
      { label: "Video Uptime", value: "99.95%" },
      { label: "Doctor Rating", value: "4.9/5" }
    ],
    features: [
      "HD Peer-to-Peer WebRTC Video & Audio Consultations",
      "Encrypted Patient Medical Record (EMR) Vault with Audit Logs",
      "Automated Doctor Schedule Slot Management & Calendar Sync",
      "Digital Prescription Generator with QR code verification",
      "Integrated Twilio SMS appointment reminders"
    ],
    challenges: "Maintaining zero-latency WebRTC connection negotiations through strict enterprise firewalls.",
    solution: "Configured turn/stun server fallback nodes with auto-reconnection handshakes in Node.js socket handlers.",
    likes: 289,
    architectureDiagram: ["React App", "Signal Server (Express)", "STUN/TURN Nodes", "WebRTC Stream", "MongoDB EMR Vault"],
    simulatedPreviewType: "dashboard"
  },
  {
    id: "edupulse-lms",
    title: "EduPulse LMS Pro",
    subtitle: "Interactive MERN Learning Management System",
    category: "MERN Full Stack",
    description: "Next-gen educational platform with video course streaming, interactive coding sandboxes, automated quizzes, and dynamic PDF certificate generation.",
    longDescription: "EduPulse delivers immersive online learning experiences for over 80,000 students. Developers can stream HLS video, test code directly in an embedded browser sandbox, track lesson progress, and earn cryptographic certificates upon course completion.",
    featured: false,
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
    techStack: ["React 19", "Node.js", "Express", "MongoDB", "Cloudinary", "Monaco Editor", "Tailwind CSS"],
    githubUrl: "https://github.com/alexrivera-dev/edupulse-lms-pro",
    liveUrl: "https://edupulse-lms.demo.app",
    metrics: [
      { label: "Enrolled Students", value: "82,000+" },
      { label: "Video Load Time", value: "< 250ms" },
      { label: "Course Completion", value: "76%" }
    ],
    features: [
      "Adaptive HLS video streaming powered by Cloudinary CDN",
      "In-browser code execution sandbox powered by Web Workers",
      "Gamified student leaderboards & achievement badges",
      "Instructor analytics portal for revenue & enrollment tracking",
      "Dynamic certificate generation with verified PDF download"
    ],
    challenges: "Handling browser memory overhead while compiling JavaScript code inside client sandboxes.",
    solution: "Isolated code executions inside sandboxed Web Workers with strict execution time limits.",
    likes: 215,
    architectureDiagram: ["React UI", "Express Backend", "Cloudinary Video CDN", "MongoDB Collections", "Web Worker Sandbox"],
    simulatedPreviewType: "lms"
  },
  {
    id: "cryptic-chathub",
    title: "Cryptic ChatHub",
    subtitle: "Real-Time E2E Encrypted Chat & Collaboration",
    category: "MERN Full Stack",
    description: "High-concurrency messaging application built on Node WebSockets and MongoDB, with Signal protocol end-to-end encryption and voice channels.",
    longDescription: "Cryptic ChatHub gives privacy-focused teams a secure communication hub. All messages are encrypted client-side before transmission over WebSockets, ensuring zero-knowledge privacy on the Node.js server.",
    featured: false,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    techStack: ["React 19", "Socket.io", "Express", "Node.js", "MongoDB", "WebCrypto API", "Tailwind CSS"],
    githubUrl: "https://github.com/alexrivera-dev/cryptic-chathub",
    liveUrl: "https://cryptic-chat.demo.app",
    metrics: [
      { label: "Concurrent Socket Conn", value: "50,000" },
      { label: "Encryption", value: "AES-GCM-256" },
      { label: "Message Delivery", value: "< 15ms" }
    ],
    features: [
      "End-to-end key exchange using WebCrypto API diffie-hellman keys",
      "Real-time typing indicators, read receipts, and online status sync",
      "Rich media attachments with client-side image compression",
      "Group voice channels powered by WebAudio and WebRTC",
      "Message search with client-side decrypted index"
    ],
    challenges: "Syncing socket state across multiple scaled Express server instances.",
    solution: "Utilized Redis Pub/Sub adapter for Socket.io across clustered Node processes.",
    likes: 198,
    architectureDiagram: ["React Chat UI", "Socket.io Gateway", "Redis Pub/Sub Broker", "MongoDB Message Store", "WebCrypto Keys"],
    simulatedPreviewType: "chat"
  },
  {
    id: "veloce-admin-pro",
    title: "Veloce Enterprise Admin",
    subtitle: "Multi-Tenant MERN Analytics Dashboard",
    category: "Admin Dashboards",
    description: "Sophisticated enterprise dashboard featuring real-time financial charts, system health monitors, user audit logs, and customizable widget grids.",
    longDescription: "Veloce Admin Pro serves enterprise decision makers with real-time operational visibility. Built with React 19, Recharts, Express, and MongoDB, it features dynamic theme customizers, drill-down data tables, CSV exports, and RBAC security.",
    featured: false,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    techStack: ["React 19", "Express", "Node.js", "MongoDB", "Recharts", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/alexrivera-dev/veloce-admin-pro",
    liveUrl: "https://veloce-admin.demo.app",
    metrics: [
      { label: "Data Records Rendered", value: "1M+" },
      { label: "Chart Render Time", value: "16ms (60fps)" },
      { label: "Export Speed", value: "50k rows in 1s" }
    ],
    features: [
      "Draggable drag-and-drop dashboard widget customizer",
      "Real-time WebSocket data stream for server health metrics",
      "Advanced table filtering, virtual scrolling, and multi-sort",
      "Automated PDF & CSV report generation engine",
      "Granular user permissions matrix (Owner, Admin, Manager, Analyst)"
    ],
    challenges: "Rendering 100,000+ data rows without causing browser UI freezes.",
    solution: "Implemented virtualized row DOM windowing with React Window and Web Workers data parsing.",
    likes: 276,
    architectureDiagram: ["React 19 Dashboard", "Recharts Layer", "Express Aggregation Pipeline", "MongoDB TimeSeries", "Redis Cache"],
    simulatedPreviewType: "dashboard"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Mastery",
    iconName: "Layout",
    skills: [
      { name: "React 19 / Next.js 15", level: 98, experience: "7 Years", icon: "Atom", badge: "Expert", description: "Hooks, Server Actions, Suspense, Concurrent Rendering, Custom Hooks, Context" },
      { name: "TypeScript", level: 95, experience: "6 Years", icon: "FileCode", badge: "Expert", description: "Strict typing, Generics, Utility Types, AST, Type Guards" },
      { name: "Tailwind CSS v4", level: 98, experience: "5 Years", icon: "Palette", badge: "Expert", description: "Custom Design Systems, Responsive Breakpoints, Glassmorphism, Animations" },
      { name: "Framer Motion & GSAP", level: 92, experience: "4 Years", icon: "Sparkles", badge: "Advanced", description: "Scroll animations, Layout Morphing, 3D Tilt, Particle Physics" },
      { name: "Redux Toolkit / Zustand", level: 94, experience: "6 Years", icon: "Database", badge: "Expert", description: "Global state management, RTK Query, Persistent Store, Selectors" }
    ]
  },
  {
    title: "Backend & Microservices",
    iconName: "Server",
    skills: [
      { name: "Node.js & Express.js", level: 96, experience: "7 Years", icon: "Server", badge: "Expert", description: "REST APIs, Express Middleware, Event Loop optimization, Clustering, Streams" },
      { name: "MongoDB & Mongoose", level: 95, experience: "7 Years", icon: "Database", badge: "Expert", description: "Aggregation Pipelines, Indexing, Sharding, Schema Design, Atlas Search" },
      { name: "Redis & Caching", level: 90, experience: "5 Years", icon: "Zap", badge: "Advanced", description: "In-memory caching, Pub/Sub messaging, Distributed locking, Rate limiting" },
      { name: "WebSockets & Socket.io", level: 92, experience: "5 Years", icon: "Radio", badge: "Advanced", description: "Real-time bidirectional streaming, Room channels, Heartbeat reconnections" },
      { name: "JWT, OAuth 2.0 & Auth", level: 94, experience: "6 Years", icon: "Lock", badge: "Expert", description: "Secure cookie storage, Refresh tokens, RBAC, Passkeys, Google/GitHub OAuth" }
    ]
  },
  {
    title: "Cloud, DevOps & Tools",
    iconName: "Cloud",
    skills: [
      { name: "Docker & Containers", level: 88, experience: "4 Years", icon: "Container", badge: "Advanced", description: "Multi-stage Dockerfiles, Docker Compose, Microservice orchestration" },
      { name: "AWS & GCP Cloud Run", level: 86, experience: "4 Years", icon: "CloudRain", badge: "Advanced", description: "EC2, S3, CloudFront, Lambda, Serverless deployment, Cloud Run" },
      { name: "Git & GitHub CI/CD", level: 95, experience: "7 Years", icon: "GitBranch", badge: "Expert", description: "GitHub Actions, Workflows, Branch protection, Automated lint/test" },
      { name: "Vercel & Render", level: 96, experience: "5 Years", icon: "Globe", badge: "Expert", description: "Edge functions, Incremental Static Regeneration, Environment variables" }
    ]
  },
  {
    title: "AI Integration & Next-Gen",
    iconName: "Cpu",
    skills: [
      { name: "Gemini API & LLMs", level: 94, experience: "3 Years", icon: "Bot", badge: "Expert", description: "Multimodal prompts, Streaming responses, System instructions, Function calling" },
      { name: "OpenAI & Vector DBs", level: 90, experience: "3 Years", icon: "Brain", badge: "Advanced", description: "Embeddings, Pinecone, MongoDB Atlas Vector Search, RAG pipelines" },
      { name: "Three.js & Canvas FX", level: 85, experience: "3 Years", icon: "Box", badge: "Intermediate", description: "3D particle grids, WebGL shaders, Interactive canvas backgrounds" }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: "mern-app-dev",
    title: "Full Stack MERN Web Development",
    description: "End-to-end custom web application engineering using MongoDB, Express, React, and Node.js with ultra-clean code and scalable architecture.",
    icon: "Layers",
    features: [
      "Custom React 19 Frontend with Tailwind CSS",
      "Robust Express/Node.js API Architecture",
      "MongoDB Database Design with Mongoose Schema",
      "JWT / OAuth Authentication & Authorization",
      "Full Mobile & Tablet Responsive Layouts"
    ],
    popular: true,
    startingPrice: "$2,500",
    deliveryTime: "2-3 Weeks"
  },
  {
    id: "api-microservices",
    title: "Custom RESTful & GraphQL APIs",
    description: "High-performance API backends built for extreme speed, Redis caching, robust security, rate-limiting, and 99.99% reliability.",
    icon: "Server",
    features: [
      "RESTful & GraphQL Endpoint Design",
      "Redis Caching Layer for sub-50ms responses",
      "Socket.io WebSockets for Real-time Data",
      "Swagger / Postman API Documentation",
      "Automated Unit & Integration Testing"
    ],
    startingPrice: "$1,500",
    deliveryTime: "1-2 Weeks"
  },
  {
    id: "saas-admin-dashboards",
    title: "SaaS & Enterprise Admin Dashboards",
    description: "Data-dense, interactive dashboards equipped with real-time financial charts, user management, export tools, and sleek modern UI.",
    icon: "BarChart3",
    features: [
      "Interactive Charts with Recharts & D3",
      "Role-based Access Control (RBAC)",
      "CSV, PDF & Excel Export Engines",
      "Dark & Light Mode Luxury Themes",
      "Real-time Notification Feeds"
    ],
    popular: true,
    startingPrice: "$2,000",
    deliveryTime: "2 Weeks"
  },
  {
    id: "ecommerce-engines",
    title: "Custom E-Commerce Platforms",
    description: "High-converting online shopping engines with custom cart management, Stripe payments, inventory webhooks, and SEO optimizations.",
    icon: "ShoppingBag",
    features: [
      "Stripe, PayPal & Crypto Payment Integrations",
      "Real-time Inventory & Order Status Sync",
      "SEO & Open Graph Meta Optimizations",
      "Customer Review & Rating System",
      "Admin Inventory & Sales Analytics"
    ],
    startingPrice: "$3,000",
    deliveryTime: "3-4 Weeks"
  },
  {
    id: "ai-llm-integration",
    title: "AI Integration & LLM SaaS Solutions",
    description: "Supercharge your software with Gemini 2.5 Flash, OpenAI models, automated document processing, intelligent chatbots, and RAG pipelines.",
    icon: "Sparkles",
    features: [
      "Gemini API & OpenAI API Integration",
      "Real-time Response Streaming over SSE",
      "Custom RAG Vector Document Processing",
      "Smart Prompt Engineering & Guardrails",
      "Voice & Image Generation Features"
    ],
    startingPrice: "$1,800",
    deliveryTime: "1-2 Weeks"
  },
  {
    id: "performance-audit",
    title: "Performance Optimization & Code Audit",
    description: "Transform lagging web applications into lightning-fast platforms with 95+ Lighthouse scores, code refactoring, and security patches.",
    icon: "Zap",
    features: [
      "Lighthouse 95+ Score Optimization",
      "Bundle Size Reduction & Code Splitting",
      "MongoDB Query Indexing & Aggregation Tuning",
      "Security Vulnerability Audit & Patches",
      "Memory Leak Detection & Fixes"
    ],
    startingPrice: "$800",
    deliveryTime: "3-5 Days"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    period: "2023 - PRESENT",
    role: "Senior Full Stack MERN Tech Lead",
    company: "Veloce Tech Solutions",
    location: "San Francisco, CA (Hybrid)",
    type: "Lead",
    description: "Leading an engineering squad of 8 full-stack developers in building enterprise SaaS platforms for Fortune 500 fintech and e-commerce clients.",
    achievements: [
      "Architected microservice backend using Express, Node, Redis, and MongoDB handling 4M+ daily API requests.",
      "Reduced client platform bounce rates by 35% through SSR React performance overhauls.",
      "Mentored junior developers and established CI/CD GitHub Actions pipelines reducing deployment times by 60%."
    ],
    skills: ["React 19", "Node.js", "Express", "MongoDB", "Redis", "TypeScript", "AWS"]
  },
  {
    id: "exp-2",
    period: "2021 - 2023",
    role: "Senior Full Stack Developer",
    company: "CloudScale Inc.",
    location: "Remote",
    type: "Full-time",
    description: "Engineered high-concurrency cloud dashboards, real-time collaboration tools, and custom payment engines for global startups.",
    achievements: [
      "Integrated Gemini API and OpenAI models into customer support SaaS, handling 500k automated inquiries monthly.",
      "Designed real-time WebSockets notification engine supporting 30k concurrent socket connections.",
      "Achieved 99.8% customer satisfaction score across 40+ completed contract sprints."
    ],
    skills: ["MERN Stack", "Gemini API", "WebSockets", "Stripe", "Docker", "Tailwind CSS"]
  },
  {
    id: "exp-3",
    period: "2019 - 2021",
    role: "MERN Stack Developer",
    company: "CodeCraft Digital Agency",
    location: "Austin, TX",
    type: "Full-time",
    description: "Developed custom React web applications, Express REST APIs, and MongoDB database schemas for international clients.",
    achievements: [
      "Delivered 25+ client projects on time and within budget, specializing in custom e-commerce and real estate platforms.",
      "Optimized legacy Node.js backends, cutting API response latency from 600ms down to 80ms.",
      "Created reusable UI component library used across 12 agency client builds."
    ],
    skills: ["React", "Express", "Node.js", "MongoDB", "Redux", "REST APIs"]
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "First Year Commarce",
    institution: "Collage-Boys",
    period: "2026"
    // details: "Graduated Magna Cum Laude. Focused on Distributed Systems, Database Management Systems, Data Structures, and Software Architecture."
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-aws",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    issueDate: "2024",
    credentialId: "AWS-SAA-8492019",
    credentialUrl: "https://aws.amazon.com/verification",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    badgeColor: "from-amber-500 to-orange-600",
    skills: ["Cloud Architecture", "AWS EC2", "S3", "CloudFront", "IAM", "Serverless"]
  },
  {
    id: "cert-mongodb",
    title: "MongoDB Certified Developer Associate",
    issuer: "MongoDB Inc.",
    issueDate: "2023",
    credentialId: "MDB-DEV-773821",
    credentialUrl: "https://university.mongodb.com/verification",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80",
    badgeColor: "from-emerald-500 to-green-600",
    skills: ["Schema Design", "Aggregation Pipeline", "MongoDB Atlas", "Indexing", "Performance"]
  },
  {
    id: "cert-meta",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta (Coursera)",
    issueDate: "2022",
    credentialId: "META-FE-993812",
    credentialUrl: "https://coursera.org/verify/meta-fe",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    badgeColor: "from-blue-500 to-indigo-600",
    skills: ["React 19", "Advanced JS", "UI/UX Design", "Testing", "Accessibility"]
  },
  {
    id: "cert-google-ai",
    title: "Google AI Developer Certification",
    issuer: "Google Cloud",
    issueDate: "2025",
    credentialId: "GCP-AI-102938",
    credentialUrl: "https://cloud.google.com/certification",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    badgeColor: "from-cyan-500 to-blue-600",
    skills: ["Gemini API", "Prompt Engineering", "LLM Fine-Tuning", "Vector Search"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Marcus Vance",
    role: "CTO & Co-Founder",
    company: "Veloce Financials",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "Alex is hands down the best MERN developer I have hired on Upwork. He delivered our enterprise fintech dashboard ahead of deadline, with zero bugs and sub-50ms API response speeds. His code is clean, modular, and extremely well-documented.",
    platform: "Upwork Top Rated",
    projectType: "MERN Fintech SaaS"
  },
  {
    id: "test-2",
    name: "Elena Rostova",
    role: "VP of Product",
    company: "CloudScale Systems",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "Working with Alex felt like having a full world-class engineering agency inside one person. He integrated Gemini AI into our existing React & Express platform seamlessly, scaling token streaming smoothly. Highly recommended!",
    platform: "Fiverr Pro",
    projectType: "AI Assistant Integration"
  },
  {
    id: "test-3",
    name: "David Chen",
    role: "Founder & CEO",
    company: "Nexus Commerce",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    text: "Alex completely rebuilt our e-commerce store with MERN, Redis, and Stripe. Our conversion rate increased by 42% on week 1 thanks to blazing fast page loads and smooth checkout animations. A true senior craftsman!",
    platform: "Direct Contract",
    projectType: "E-Commerce Overhaul"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "mern-react19-2026",
    title: "Mastering Full Stack MERN Architecture in 2026: React 19 & Node Microservices",
    excerpt: "Explore next-gen MERN stack patterns including React 19 Server Actions, MongoDB Atlas Search optimization, and Redis Pub/Sub microservices.",
    fullContent: `
### Introduction

The MERN stack (MongoDB, Express, React, Node.js) has evolved dramatically. With the release of **React 19** and modern Node.js features, developers can now build applications that rival native software in speed and fluid user experience.

### Key Architectural Pillars in 2026

1. **Atomic Data Caching with Redis**:
   Never query MongoDB directly for static or high-read collections. Wrap your Mongoose queries in a Redis caching layer with intelligent TTL invalidation.

2. **React 19 Concurrent Features**:
   Utilize \`useActionState\` and \`useOptimistic\` to deliver zero-latency UI updates to users before backend HTTP responses complete.

3. **Server-Sent Events (SSE) for AI Streaming**:
   When integrating LLM APIs like Gemini 2.5 Flash, prefer SSE over heavy WebSockets for one-way token streaming to minimize connection overhead.

### Code Sample: Redis Caching Pattern in Express

\`\`\`typescript
import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);

export async function getCachedProducts(category: string) {
  const cacheKey = \`products:\${category}\`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const products = await Product.find({ category }).lean();
  await redis.setex(cacheKey, 300, JSON.stringify(products));
  return products;
}
\`\`\`

### Conclusion

By combining atomic caching, optimistic React updates, and clean modular code, you can build MERN applications capable of handling millions of requests with sub-100ms response times.
    `,
    readTime: "6 min read",
    date: "Aug 2026",
    category: "MERN Stack",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    tags: ["React 19", "Node.js", "MongoDB", "Redis", "TypeScript"],
    author: {
      name: "Alex Rivera",
      avatar: "/src/assets/images/alex_rivera_profile_1785833092249.jpg"
    }
  },
  {
    id: "gemini-ai-mern-integration",
    title: "Integrating Gemini 2.5 AI into MERN SaaS Platforms: A Complete Developer Guide",
    excerpt: "Step-by-step blueprint for adding real-time streaming AI capabilities, vector document search, and multimodal analysis into Node & React backends.",
    fullContent: `
### Why Gemini API for Full Stack Developers?

Gemini 2.5 Flash provides incredible speed, generous context windows, and robust multimodal reasoning. Incorporating AI features into your MERN SaaS can double user engagement and automate repetitive workflows.

### Building the Server-Side Route with @google/genai

Always execute Gemini API requests on your Express server to protect your API key and enforce rate limits.

\`\`\`typescript
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/ai/summarize', async (req, res) => {
  const { text } = req.body;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: text,
    config: {
      systemInstruction: 'You are an executive summarizer. Provide 3 punchy bullet points.',
    }
  });
  res.json({ summary: response.text });
});
\`\`\`

### Production Best Practices

- Always sanitize input strings to prevent prompt injection.
- Implement rate limiting with Redis per IP or per JWT user ID.
- Store conversation history in MongoDB collections for session persistence.
    `,
    readTime: "8 min read",
    date: "Jul 2026",
    category: "AI & Web Dev",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["Gemini API", "Node.js", "Express", "AI SaaS", "React"],
    author: {
      name: "Alex Rivera",
      avatar: "/src/assets/images/alex_rivera_profile_1785833092249.jpg"
    }
  },
  {
    id: "lighthouse-99-react-performance",
    title: "How I Achieved a 99+ Lighthouse Score on Heavy Commercial React Applications",
    excerpt: "Practical techniques for eliminating layout shifts, reducing bundle sizes, lazy loading images, and optimizing critical rendering paths.",
    fullContent: `
### The 99+ Score Philosophy

Performance is a feature, not an afterthought. High-performing websites rank higher on Google SEO and convert visitors significantly better.

### Essential Optimization Techniques

1. **Image Optimization & Aspect Ratios**: Always set fixed aspect ratios or aspect classes to prevent Cumulative Layout Shift (CLS).
2. **Dynamic Code Splitting**: Wrap non-critical modals and secondary tab views in React \`lazy\` and \`Suspense\`.
3. **Font Preloading & Display Swap**: Use system font fallbacks or preloaded WOFF2 fonts with \`font-display: swap\`.
4. **Debounced Event Listeners**: Never bind raw scroll or mousemove handlers without requestAnimationFrame or debouncing.

\`\`\`tsx
import { lazy, Suspense } from 'react';

const HeavyModal = lazy(() => import('./HeavyModal'));

export function App() {
  return (
    <Suspense fallback={<div className="animate-pulse bg-gray-800 h-64 rounded-xl" />}>
      <HeavyModal />
    </Suspense>
  );
}
\`\`\`
    `,
    readTime: "5 min read",
    date: "Jun 2026",
    category: "Frontend Dev",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
    tags: ["Performance", "Lighthouse", "React", "Optimization"],
    author: {
      name: "Alex Rivera",
      avatar: "/src/assets/images/alex_rivera_profile_1785833092249.jpg"
    }
  }
];
