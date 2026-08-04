export type SectionId = 
  | 'home' 
  | 'about' 
  | 'skills' 
  | 'services' 
  | 'projects' 
  | 'experience' 
  | 'certificates' 
  | 'github' 
  | 'testimonials' 
  | 'blog' 
  | 'contact';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'MERN Full Stack' | 'AI & Cloud' | 'E-Commerce' | 'Admin Dashboards' | 'React/Next.js';
  description: string;
  longDescription: string;
  featured?: boolean;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  metrics: { label: string; value: string }[];
  features: string[];
  challenges: string;
  solution: string;
  likes: number;
  architectureDiagram?: string[];
  simulatedPreviewType?: 'ecommerce' | 'saas' | 'chat' | 'dashboard' | 'lms';
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    icon: string;
    badge?: string;
    description: string;
  }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  popular?: boolean;
  startingPrice: string;
  deliveryTime: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Lead';
  description: string;
  achievements: string[];
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  image: string;
  badgeColor: string;
  skills: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
  platform: 'Upwork Top Rated' | 'Fiverr Pro' | 'Direct Contract' | 'LinkedIn Recommendation';
  projectType: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  fullContent: string;
  readTime: string;
  date: string;
  category: string;
  image: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface GithubStatsData {
  username: string;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  totalStars: number;
  totalRepos: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  recentRepos: {
    name: string;
    stars: number;
    forks: number;
    language: string;
    description: string;
  }[];
}
