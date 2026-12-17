// ============================================================
//  EDIT EVERYTHING FROM THIS ONE FILE
//  Photo:      replace src/assets/images/profile.jpg
//  WhatsApp:   DEVELOPER_INFO.whatsapp / whatsappLink below
//  LinkedIn:   DEVELOPER_INFO.linkedin below
//  Projects:   PROJECTS array below (add mobile app names +
//              screenshots here when ready)
//  Reviews:    TESTIMONIALS array below (add real client
//              quotes here when you get them)
// ============================================================
import {
  Project,
  SkillCategory,
  Service,
  Experience,
  Education,
  Certificate,
  Testimonial,
  BlogPost
} from '../types';

// Imported properly so Vite bundles them (raw string paths
// into the source folder break in production builds).
import profileImage from '../assets/images/profile.jpg';
import ecommercePreview from '../assets/images/nexus_ecommerce_preview_1785833157114.jpg';
import dashboardPreview from '../assets/images/ai_saas_dashboard_preview_1785833254430.jpg';

export const DEVELOPER_INFO = {
  name: "GHULAM HASSAN",
  title: "Full Stack Developer & Mobile App Developer",
  shortBio: "I build complete web products with React, Next.js, Node.js and MongoDB — and cross-platform mobile apps with React Native & Expo. My projects are live and deployed, not just tutorial demos.",
  location: "Pakistan · Working Worldwide",
  email: "ghulamhassan.dev6@gmail.com",
  whatsapp: "+92 346 3628863",
  whatsappLink: "https://wa.me/923463628863",
  github: "https://github.com/ghulamhassan120",
  linkedin: "https://linkedin.com/in/ghulamhassan190",
  profileImage,
  liveProducts: 3,
  availability: "Available for Freelance & Remote Work",
  resumeUrl: "#resume",
};

export const PROJECTS: Project[] = [
  {
    id: "pakforces-preparation",
    title: "PakForces Preparation",
    subtitle: "Pakistan Army / Navy / Air Force Test Preparation Portal",
    category: "Web Apps",
    description: "Live test-preparation platform for Pakistan Armed Forces aspirants — live vacancies, a 1,400-question bank, per-user shuffled tests and AI-generated questions with admin approval.",
    longDescription: "PakForces Preparation is a full stack MERN product deployed on Vercel. Students sign up, browse live Army/Navy/Air Force vacancies, and take practice tests from a 1,400-question bank (7 subjects × 200 questions). Every user gets their own shuffled question and option order, stored per account. An admin panel manages vacancies and questions, and a Gemini AI panel generates new questions into a pending queue — nothing enters the bank without admin approval, keeping the bank at exactly 200 per subject.",
    featured: true,
    image: dashboardPreview,
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "Gemini AI", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/ghulamhassan120/Full-Stack-PakForces",
    liveUrl: "https://pakforces.vercel.app",
    metrics: [
      { label: "Question Bank", value: "1,400" },
      { label: "Subjects", value: "7 × 200" },
      { label: "Status", value: "Live" }
    ],
    features: [
      "Live Army / Navy / Air Force vacancy listings with admin management",
      "1,400-question bank — 7 subjects, 200 questions each",
      "Per-user shuffled question + option order, saved per account",
      "Gemini AI question generation with admin approval queue",
      "JWT authentication with secure refresh-token cookies",
      "Full admin panel: users, vacancies, questions, medical requirements"
    ],
    challenges: "Every new user needed a different test while the question bank had to stay fixed at 200 per subject, and AI-generated questions could not enter the bank unchecked.",
    solution: "Stored a shuffled question set per user account, and built an approval-rotation system: Gemini generates into a pending queue, and only on admin approval does a question enter the bank while the oldest one leaves.",
    likes: 0,
    architectureDiagram: ["React Frontend", "Express API", "MongoDB Atlas", "Gemini AI", "Vercel Hosting"],
    simulatedPreviewType: "dashboard"
  },
  {
    id: "e-cormarce-store",
    title: "E-Commerce Store",
    subtitle: "Full Stack Online Store with Admin Panel",
    category: "E-Commerce",
    description: "Complete e-commerce system — product management, cart, orders, JWT authentication and Cloudinary image uploads. Backend live on Vercel.",
    longDescription: "A full stack e-commerce application built with React on the frontend and Node.js, Express and MongoDB on the backend. It includes product catalog management, cart and order flow, user authentication with JWT, and product image uploads through Cloudinary. The backend is deployed live on Vercel and connected to MongoDB Atlas.",
    featured: false,
    image: ecommercePreview,
    techStack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/ghulamhassan120/E-cormarce",
    liveUrl: "https://e-cormarce-6x3m.vercel.app",
    metrics: [
      { label: "Stack", value: "MERN" },
      { label: "Images", value: "Cloudinary" },
      { label: "Status", value: "Live" }
    ],
    features: [
      "Product catalog with categories and image uploads via Cloudinary",
      "Cart and order management flow",
      "JWT-based user authentication and protected routes",
      "Admin product management",
      "REST API backend deployed on Vercel with MongoDB Atlas"
    ],
    challenges: "Deploying a traditional Express server with file uploads on serverless hosting without rewriting the whole backend.",
    solution: "Split the backend into an app module plus a serverless entry point, and moved all image storage to Cloudinary so nothing depends on local disk.",
    likes: 0,
    architectureDiagram: ["React Storefront", "Express API", "MongoDB Atlas", "Cloudinary CDN", "Vercel"],
    simulatedPreviewType: "ecommerce"
  },
  {
    id: "passport-photo-maker",
    title: "Passport / CNIC Photo Maker",
    subtitle: "SaaS Tool — AI Background Removal & Print Sheets",
    category: "SaaS",
    description: "SaaS tool that removes photo backgrounds with AI, applies white/blue background, auto-frames the face to passport size and generates print-ready sheets.",
    longDescription: "Passport / CNIC Photo Maker solves a real local problem: people need passport and CNIC photos with exact size and background rules. Upload a photo, the AI removes the background, the face is auto-framed inside a head guide, and you can download a single high-resolution photo, a 4×6 / A4 print sheet with cut lines at 300 DPI, or an online-upload file under 60 KB. Presets cover Pakistan Passport (35×45mm), CNIC, studio blue forms and 2×2 inch.",
    featured: false,
    image: dashboardPreview,
    techStack: ["React", "AI Background Removal", "Canvas API", "Face Detection", "Tailwind CSS"],
    githubUrl: "https://github.com/ghulamhassan120",
    liveUrl: "https://github.com/ghulamhassan120",
    metrics: [
      { label: "Presets", value: "4 Sizes" },
      { label: "Print Sheet", value: "300 DPI" },
      { label: "Upload File", value: "< 60 KB" }
    ],
    features: [
      "AI background removal to white / studio blue / light blue",
      "Face auto-framing with drag, zoom and brightness adjustment",
      "Pakistan Passport 35×45mm, CNIC, studio blue and 2×2 inch presets",
      "4×6 inch and A4 print sheets with cut lines at 300 DPI",
      "Online-upload file export (350×467px, under 60 KB)"
    ],
    challenges: "Passport photos have strict size, background and head-position rules, but users upload ordinary phone photos from any angle and lighting.",
    solution: "Combined AI segmentation for clean cutouts with face detection to auto-frame the head inside the guide, plus manual drag/zoom so users can fine-tune before printing.",
    likes: 0,
    architectureDiagram: ["Photo Upload", "AI Segmentation", "Face Framing", "Canvas Export", "Print Sheet"],
    simulatedPreviewType: "saas"
  },
  {
    id: "mobile-apps-react-native",
    title: "Mobile Apps — React Native & Expo",
    subtitle: "Cross-Platform iOS & Android Apps from One Codebase",
    category: "Mobile Apps",
    description: "Mobile applications built with React Native and Expo — one codebase for Android and iOS, connected to the same Node.js / MongoDB backends as my web products.",
    longDescription: "Alongside web development, I build cross-platform mobile apps with React Native and Expo. One TypeScript codebase ships to both Android and iOS, with navigation, forms, API integration and device features handled through Expo's tooling. Apps connect to the same Express + MongoDB backends used by my web products, so web and mobile share one system.",
    featured: false,
    image: ecommercePreview,
    techStack: ["React Native", "Expo", "TypeScript", "Node.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/ghulamhassan120",
    liveUrl: "https://github.com/ghulamhassan120",
    metrics: [
      { label: "Platforms", value: "iOS + Android" },
      { label: "Codebase", value: "One" },
      { label: "Framework", value: "Expo" }
    ],
    features: [
      "One React Native codebase for Android and iOS",
      "Expo tooling for fast builds and updates",
      "Navigation, forms and API-driven screens",
      "Shared Node.js / MongoDB backend with web products",
      "TypeScript across the whole app"
    ],
    challenges: "Keeping one codebase feeling native on both Android and iOS without doubling development time.",
    solution: "React Native with Expo and platform-aware styling, backed by shared REST APIs so mobile and web stay in sync.",
    likes: 0,
    architectureDiagram: ["React Native App", "Expo", "REST API", "Express Backend", "MongoDB Atlas"],
    simulatedPreviewType: "dashboard"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    iconName: "Layout",
    skills: [
      { name: "React / Next.js", level: 90, experience: "Core Skill", icon: "Atom", badge: "Strong", description: "Hooks, components, routing, state management, API integration" },
      { name: "TypeScript", level: 85, experience: "Core Skill", icon: "FileCode", badge: "Strong", description: "Typed components, interfaces, safer refactoring" },
      { name: "Tailwind CSS", level: 92, experience: "Core Skill", icon: "Palette", badge: "Strong", description: "Responsive layouts, design systems, dark themes, animations" },
      { name: "Framer Motion", level: 80, experience: "Used in Projects", icon: "Sparkles", badge: "Good", description: "Scroll animations, page transitions, hover effects" }
    ]
  },
  {
    title: "Mobile App Development",
    iconName: "Smartphone",
    skills: [
      { name: "React Native", level: 88, experience: "Core Skill", icon: "Smartphone", badge: "Strong", description: "Cross-platform Android & iOS apps from one codebase" },
      { name: "Expo", level: 88, experience: "Core Skill", icon: "Rocket", badge: "Strong", description: "Fast builds, device APIs, over-the-air updates" },
      { name: "Mobile UI / Navigation", level: 85, experience: "Used in Projects", icon: "Layout", badge: "Good", description: "Stack & tab navigation, forms, lists, gestures" }
    ]
  },
  {
    title: "Backend & Database",
    iconName: "Server",
    skills: [
      { name: "Node.js & Express", level: 90, experience: "Core Skill", icon: "Server", badge: "Strong", description: "REST APIs, middleware, file uploads, serverless deployment" },
      { name: "MongoDB & Mongoose", level: 88, experience: "Core Skill", icon: "Database", badge: "Strong", description: "Schema design, aggregation, Atlas hosting" },
      { name: "JWT Authentication", level: 88, experience: "Used in Projects", icon: "Lock", badge: "Strong", description: "Access + refresh tokens, secure cookies, protected routes" },
      { name: "REST API Design", level: 90, experience: "Core Skill", icon: "Plug", badge: "Strong", description: "Clean endpoints, validation, error handling" }
    ]
  },
  {
    title: "Tools, Deployment & AI",
    iconName: "Cloud",
    skills: [
      { name: "Git & GitHub", level: 88, experience: "Daily Use", icon: "GitBranch", badge: "Strong", description: "Version control, branches, GitHub-based deployment" },
      { name: "Vercel Deployment", level: 90, experience: "Live Products", icon: "Globe", badge: "Strong", description: "Frontend + serverless backend deploys, env variables" },
      { name: "Gemini AI Integration", level: 82, experience: "Used in PakForces", icon: "Bot", badge: "Good", description: "AI question generation, structured JSON responses, approval queues" },
      { name: "Cloudinary", level: 82, experience: "Used in E-Commerce", icon: "CloudRain", badge: "Good", description: "Image upload, storage and CDN delivery" }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: "full-stack-web",
    title: "Full Stack Web Development",
    description: "Complete web applications with React/Next.js frontend, Node.js + Express backend and MongoDB — built, deployed and live, like PakForces.",
    icon: "Layers",
    features: [
      "React / Next.js frontend with Tailwind CSS",
      "Node.js + Express REST API backend",
      "MongoDB database design",
      "Login, signup and admin panel",
      "Deployment on Vercel included"
    ],
    popular: true,
    startingPrice: "$500",
    deliveryTime: "2-4 Weeks"
  },
  {
    id: "mobile-app-dev",
    title: "Mobile App Development",
    description: "Cross-platform Android & iOS apps with React Native and Expo — one codebase, connected to your backend.",
    icon: "Smartphone",
    features: [
      "React Native + Expo, Android & iOS",
      "Login, navigation and API screens",
      "Connected to Node.js / MongoDB backend",
      "Clean, fast mobile UI",
      "Builds ready for Play Store / App Store"
    ],
    startingPrice: "$600",
    deliveryTime: "2-4 Weeks"
  },
  {
    id: "ecommerce-store",
    title: "E-Commerce Store",
    description: "Online store with product management, cart, orders and image uploads — based on my live e-commerce system.",
    icon: "ShoppingBag",
    features: [
      "Product catalog with categories",
      "Cart and order management",
      "Cloudinary image uploads",
      "Customer accounts with JWT auth",
      "Admin panel for products & orders"
    ],
    startingPrice: "$700",
    deliveryTime: "3-4 Weeks"
  },
  {
    id: "saas-tool",
    title: "SaaS Tool / Dashboard",
    description: "Subscription-style tools and admin dashboards with user accounts, data management and AI features where needed.",
    icon: "BarChart3",
    features: [
      "User accounts and roles",
      "Admin dashboard with real data",
      "AI features (Gemini API) on request",
      "Reports and exports",
      "Deployed and maintained on Vercel"
    ],
    startingPrice: "$600",
    deliveryTime: "2-4 Weeks"
  },
  {
    id: "api-backend",
    title: "REST API Backend",
    description: "Clean, secure API backend for your web or mobile app — authentication, validation and database included.",
    icon: "Server",
    features: [
      "Express REST API with clean structure",
      "JWT authentication & protected routes",
      "MongoDB schema design",
      "File / image upload handling",
      "Deployed with environment variables"
    ],
    startingPrice: "$300",
    deliveryTime: "1-2 Weeks"
  },
  {
    id: "fix-and-improve",
    title: "Fix & Improve Existing App",
    description: "Bug fixes, design polish, new features or deployment help for your existing React / Node.js project.",
    icon: "Zap",
    features: [
      "Bug fixing and error cleanup",
      "Design and responsiveness improvements",
      "New pages or features",
      "Deployment to Vercel",
      "Clear explanation of every change"
    ],
    startingPrice: "$100",
    deliveryTime: "2-7 Days"
  }
];

// Honest journey: real products built and shipped, no fake employers.
export const EXPERIENCES: Experience[] = [
  {
    id: "journey-pakforces",
    period: "LIVE PRODUCT",
    role: "PakForces Preparation — Full Stack Product",
    company: "Self-Built & Deployed",
    location: "Pakistan · Remote",
    type: "Contract",
    description: "Built and deployed a complete test-preparation portal for Pakistan Army, Navy and Air Force aspirants — live vacancies, 1,400-question bank, per-user shuffled tests and an AI question panel.",
    achievements: [
      "Full MERN stack: React frontend, Express API, MongoDB Atlas, deployed on Vercel.",
      "Per-user shuffled question sets stored per account — every new user gets a fresh test.",
      "Gemini AI generates questions into an admin approval queue; bank stays at 200 per subject."
    ],
    skills: ["React", "Node.js", "Express", "MongoDB", "Gemini AI", "Vercel"]
  },
  {
    id: "journey-ecommerce-saas",
    period: "LIVE PRODUCTS",
    role: "E-Commerce Store & Passport Photo Maker SaaS",
    company: "Self-Built & Deployed",
    location: "Pakistan · Remote",
    type: "Contract",
    description: "Shipped a full e-commerce system with Cloudinary uploads and JWT auth, plus a SaaS photo tool with AI background removal and print-ready passport sheets.",
    achievements: [
      "E-commerce backend live on Vercel with products, cart, orders and admin management.",
      "Passport/CNIC Photo Maker: AI cutout, face auto-framing, 300 DPI print sheets.",
      "Real deployment experience: serverless Express, env variables, production debugging."
    ],
    skills: ["React", "Express", "MongoDB", "Cloudinary", "AI Tools", "Tailwind CSS"]
  },
  {
    id: "journey-mobile",
    period: "MOBILE APPS",
    role: "Mobile App Development — React Native & Expo",
    company: "Cross-Platform Apps",
    location: "Pakistan · Remote",
    type: "Contract",
    description: "Building cross-platform Android and iOS apps with React Native and Expo, connected to the same Node.js and MongoDB backends as my web products.",
    achievements: [
      "One TypeScript codebase shipping to both Android and iOS.",
      "Navigation, forms and API-driven screens with Expo tooling.",
      "Web + mobile from one developer — one backend, every platform."
    ],
    skills: ["React Native", "Expo", "TypeScript", "REST APIs", "Node.js"]
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "First Year Commerce",
    institution: "Boys College",
    period: "2026",
    details: "Studying commerce while building and shipping full stack web and mobile products."
  }
];

// No certificates claimed until real ones are earned.
// Add real certificates here later — the section hides itself when empty.
export const CERTIFICATES: Certificate[] = [];

// Honest wording: what working with me is like, based on how I
// actually build. Replace with real client quotes when available.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "feedback-1",
    name: "Live Products, Not Demos",
    role: "How I Work",
    company: "PakForces · E-Commerce · Photo Maker",
    avatar: profileImage,
    rating: 5,
    text: "Everything in my portfolio is deployed and clickable. PakForces runs a real 1,400-question bank with real users signing up — judge my work by opening the live links, not by screenshots.",
    platform: "Direct Contract",
    projectType: "Full Stack Products"
  },
  {
    id: "feedback-2",
    name: "Web + Mobile, One Developer",
    role: "How I Work",
    company: "React · React Native · Node.js",
    avatar: profileImage,
    rating: 5,
    text: "I build the website, the mobile app and the backend behind both. One person, one system — no handoff gaps between your web team and your app team.",
    platform: "Direct Contract",
    projectType: "Web & Mobile Apps"
  },
  {
    id: "feedback-3",
    name: "Clear Communication",
    role: "How I Work",
    company: "Pakistan · Working Worldwide",
    avatar: profileImage,
    rating: 5,
    text: "I explain changes in plain language before making them, show progress as I build, and never touch your code or data without your clear OK. You always know what is done and what is next.",
    platform: "Direct Contract",
    projectType: "Freelance & Remote"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "per-user-random-tests",
    title: "How I Built Per-User Random Tests for PakForces (1,400 Questions, Every User Different)",
    excerpt: "Every new signup gets a different shuffled test from the same 200-question bank. Here is the design: stored question sets, shuffled options, and correct-answer remapping.",
    fullContent: `
### The Problem

PakForces has 7 subjects with 200 questions each. If every student sees the same questions in the same order, answers get shared and the test becomes useless. I needed every user to get a different test — without growing the bank.

### The Design

1. **Stored set per user**: when a user first opens a subject, the server samples the questions, shuffles the question order AND each question's options, then stores that exact set on the user's account.
2. **Same set on re-login**: the stored set is loaded again, so a refresh or re-login never changes the test mid-way.
3. **Correct-answer remapping**: when options are shuffled, the correct answer index is remapped to its new position — verified with unit tests before going live.
4. **Top-up on delete**: if a question is deleted from the bank, the user's set is topped up automatically so the test always stays complete.

### Why It Works

The bank stays small and verified (200 per subject), students cannot copy each other's answers, and the server does the shuffling once instead of on every page load.
    `,
    readTime: "5 min read",
    date: "Dec 2026",
    category: "Full Stack",
    image: dashboardPreview,
    tags: ["Node.js", "MongoDB", "Express", "React"],
    author: {
      name: "Ghulam Hassan",
      avatar: profileImage
    }
  },
  {
    id: "gemini-approval-queue",
    title: "AI Questions With a Human Gate: My Gemini Approval-Rotation System",
    excerpt: "AI can generate exam questions, but unchecked AI questions in a live bank are dangerous. I built a pending queue where nothing enters without admin approval — and the bank size never changes.",
    fullContent: `
### The Risk

Letting an AI write directly into a live question bank means wrong answers reach students. But writing 1,400 questions by hand forever is also not realistic.

### The System

1. **Manual trigger only**: one admin click generates 20 questions for one subject. Students and page loads never trigger AI calls, so cost stays near zero on the free tier.
2. **Pending queue**: generated questions land in a PENDING state. They are invisible to students.
3. **Approval rotation**: when the admin approves a question, it enters the bank and the oldest question in that subject leaves at the same moment. The bank is always exactly 200 per subject.
4. **Model fallback**: the service discovers available Gemini Flash models and tries them in order until one responds, so a single model outage never breaks generation.

### The Lesson

AI is great at drafting, humans are great at judging. Put the human gate in the architecture, not in a promise.
    `,
    readTime: "6 min read",
    date: "Dec 2026",
    category: "AI Integration",
    image: dashboardPreview,
    tags: ["Gemini API", "Node.js", "MongoDB", "Admin Panel"],
    author: {
      name: "Ghulam Hassan",
      avatar: profileImage
    }
  },
  {
    id: "express-on-vercel",
    title: "Deploying an Express + MongoDB Backend on Vercel Without Rewriting It",
    excerpt: "My e-commerce backend was a normal Express server. Here is how I split it into an app module plus a serverless entry so the same code runs locally and on Vercel.",
    fullContent: `
### The Problem

Vercel is serverless — there is no always-running server, no cron jobs, and no local disk you can trust. My Express backend assumed all three.

### The Split

1. **app.js** — the Express app itself: routes, middleware, database connection. No listen() call.
2. **index.js** — a small local runner that imports the app and listens on a port for development.
3. **api/index.js** — exports the same app for Vercel's serverless functions, with a rewrite rule sending /api/* to it.
4. **Cloudinary for files** — image uploads go to Cloudinary, never to local disk, so serverless instances stay stateless.

### What to Watch

- Keep secrets in environment variables, never in the repo.
- Database connections must be cached/reused across function invocations.
- Anything scheduled (cron) needs a different home — serverless functions only run when called.

The same pattern now runs both my e-commerce backend and PakForces in production.
    `,
    readTime: "5 min read",
    date: "Dec 2026",
    category: "Deployment",
    image: ecommercePreview,
    tags: ["Express", "Vercel", "MongoDB", "Node.js"],
    author: {
      name: "Ghulam Hassan",
      avatar: profileImage
    }
  }
];
