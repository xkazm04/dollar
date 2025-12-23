import type { Sparkles } from "lucide-react";
import {
  FileText,
  BookOpen,
  Bot,
  Zap,
  Shield,
  Users,
  Mail,
  Calendar,
  CalendarCheck,
} from "lucide-react";

// Tech stack icons/labels
export type TechStack =
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwind"
  | "prisma"
  | "openai"
  | "anthropic"
  | "supabase"
  | "vercel"
  | "stripe"
  | "aws"
  | "node"
  | "python"
  | "langchain"
  | "ffmpeg"
  | "websocket";

// Project category for constellation grouping
export type ProjectCategory =
  | "ai-tools"
  | "productivity"
  | "creative"
  | "business"
  | "developer";

export interface ProjectFeature {
  label: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: typeof Sparkles;
  status: "live" | "development";
  progress?: number; // 0-100 for development projects
  url?: string;
  gradient: string;
  accentColor: string;
  // Enhanced properties
  techStack: TechStack[];
  category: ProjectCategory;
  features: ProjectFeature[];
  relatedProjects: string[]; // IDs of related projects
}

// Full list of all 10 projects
export const projects: Project[] = [
  {
    id: "vibeman",
    name: "Vibeman",
    shortName: "Vibeman",
    description:
      "Automated software development manager. Orchestrate your entire dev workflow with AI-powered insights, task automation, and intelligent code review.",
    icon: Bot,
    status: "development",
    progress: 72,
    gradient: "from-violet-500 to-purple-600",
    accentColor: "#8b5cf6",
    techStack: ["nextjs", "typescript", "anthropic", "langchain", "prisma"],
    category: "developer",
    features: [
      { label: "AI Code Review", description: "Intelligent PR analysis" },
      { label: "Task Automation", description: "Workflow orchestration" },
      { label: "Dev Insights", description: "Productivity analytics" },
    ],
    relatedProjects: ["simple-crm", "nexus"],
  },
  {
    id: "fa",
    name: "Bill Pilot",
    shortName: "Bill Pilot",
    description:
      "Invoice management reimagined. Create, track, and automate your billing with smart categorization and financial insights powered by AI.",
    icon: FileText,
    status: "development",
    progress: 45,
    gradient: "from-emerald-500 to-teal-600",
    accentColor: "#10b981",
    techStack: ["nextjs", "typescript", "openai", "stripe", "supabase"],
    category: "business",
    features: [
      { label: "Smart Categorization", description: "AI-powered sorting" },
      { label: "Payment Tracking", description: "Real-time status" },
      { label: "Financial Insights", description: "Spending analytics" },
    ],
    relatedProjects: ["simple-crm", "pdf-toolkit"],
  },
  {
    id: "hyper",
    name: "Hyper",
    shortName: "Hyper",
    description:
      "Create your adventure stories with the help of AI. Interactive narrative engine that adapts to your choices and generates unique story paths.",
    icon: BookOpen,
    status: "live",
    url: "https://hyper.dollarstore.dev",
    gradient: "from-orange-500 to-red-600",
    accentColor: "#f97316",
    techStack: ["nextjs", "typescript", "anthropic", "supabase", "vercel"],
    category: "creative",
    features: [
      { label: "Branching Stories", description: "Dynamic narratives" },
      { label: "AI Generation", description: "Infinite possibilities" },
      { label: "Save Progress", description: "Continue anytime" },
    ],
    relatedProjects: ["sentinel"],
  },
  {
    id: "nexus",
    name: "Time Pulse",
    shortName: "Time Pulse",
    description:
      "Personal timetracking and productivity dashboard for remote workers. Visualize your workday with personalized insights, focus metrics, and wellness recommendations.",
    icon: Zap,
    status: "development",
    progress: 52,
    gradient: "from-cyan-500 to-blue-600",
    accentColor: "#06b6d4",
    techStack: ["nextjs", "typescript", "react", "supabase", "vercel"],
    category: "productivity",
    features: [
      { label: "Focus Metrics", description: "Deep work tracking" },
      { label: "Wellness Tips", description: "Break reminders" },
      { label: "Visual Reports", description: "Weekly insights" },
    ],
    relatedProjects: ["simple-crm", "appointments", "vibeman"],
  },
  {
    id: "sentinel",
    name: "Aidio Gen",
    shortName: "Aidio Gen",
    description:
      "Create and manage your music sets with an intuitive interface. Mix, organize, and share your custom playlists and audio compositions with collaborative features.",
    icon: Shield,
    status: "development",
    progress: 38,
    gradient: "from-red-500 to-rose-600",
    accentColor: "#ef4444",
    techStack: ["nextjs", "typescript", "ffmpeg", "supabase", "websocket"],
    category: "creative",
    features: [
      { label: "Audio Mixing", description: "Seamless transitions" },
      { label: "Collaboration", description: "Real-time sharing" },
      { label: "Export Options", description: "Multiple formats" },
    ],
    relatedProjects: ["hyper"],
  },
  {
    id: "simple-crm",
    name: "Aj Kju",
    shortName: "Aj Kju",
    description:
      "CRM tailored for freelancers and small businesses with built-in time tracking and client management.",
    icon: Users,
    status: "development",
    progress: 40,
    gradient: "from-indigo-500 to-violet-600",
    accentColor: "#6366f1",
    techStack: ["nextjs", "typescript", "prisma", "supabase", "stripe"],
    category: "business",
    features: [
      { label: "Client Portal", description: "Self-service access" },
      { label: "Time Tracking", description: "Built-in timers" },
      { label: "Invoicing", description: "One-click billing" },
    ],
    relatedProjects: ["fa", "nexus", "appointments"],
  },
  {
    id: "pdf-toolkit",
    name: "Paper Craft",
    shortName: "Paper Craft",
    description:
      "Lightweight PDF toolkit for merging, splitting, compressing, and annotating documents programmatically.",
    icon: FileText,
    status: "development",
    progress: 35,
    gradient: "from-stone-500 to-gray-600",
    accentColor: "#6b7280",
    techStack: ["nextjs", "typescript", "node", "aws"],
    category: "productivity",
    features: [
      { label: "Merge & Split", description: "Combine or separate" },
      { label: "Compression", description: "Reduce file size" },
      { label: "Annotations", description: "Add notes & marks" },
    ],
    relatedProjects: ["fa"],
  },
  {
    id: "newsletter",
    name: "Postmaniac",
    shortName: "Postmaniac",
    description:
      "Email newsletter and campaign sender with templates, analytics, and scheduling for small teams.",
    icon: Mail,
    status: "development",
    progress: 54,
    gradient: "from-sky-500 to-cyan-600",
    accentColor: "#0ea5e9",
    techStack: ["nextjs", "typescript", "react", "supabase", "aws"],
    category: "business",
    features: [
      { label: "Templates", description: "Ready-made designs" },
      { label: "Analytics", description: "Open & click rates" },
      { label: "Scheduling", description: "Timed delivery" },
    ],
    relatedProjects: ["social-scheduler"],
  },
  {
    id: "social-scheduler",
    name: "Mouse of Cards",
    shortName: "MOC",
    description:
      "Schedule and publish posts across social platforms, preview feeds, and track engagement in one place.",
    icon: Calendar,
    status: "development",
    progress: 30,
    gradient: "from-pink-500 to-rose-600",
    accentColor: "#f43f5e",
    techStack: ["nextjs", "typescript", "react", "supabase", "vercel"],
    category: "business",
    features: [
      { label: "Multi-Platform", description: "All socials in one" },
      { label: "Feed Preview", description: "See before posting" },
      { label: "Engagement", description: "Track performance" },
    ],
    relatedProjects: ["newsletter"],
  },
  {
    id: "appointments",
    name: "Meat Me",
    shortName: "Meat Me",
    description:
      "Online appointment scheduling with availability management, reminders, and booking workflows.",
    icon: CalendarCheck,
    status: "development",
    progress: 65,
    gradient: "from-emerald-500 to-green-600",
    accentColor: "#10b981",
    techStack: ["nextjs", "typescript", "supabase", "stripe", "vercel"],
    category: "productivity",
    features: [
      { label: "Availability", description: "Set your schedule" },
      { label: "Reminders", description: "Auto notifications" },
      { label: "Payments", description: "Collect deposits" },
    ],
    relatedProjects: ["nexus", "simple-crm"],
  },
];

// Featured 5 projects for compact orbit view
export const featuredProjects: Project[] = [
  projects[0], // Vibeman
  projects[1], // InvoiceFlow
  projects[2], // Hyper
  projects[3], // RemoteHub
  projects[4], // SoundForge
];

// Tech stack display info
export const techStackInfo: Record<
  TechStack,
  { label: string; color: string }
> = {
  nextjs: { label: "Next.js", color: "#000000" },
  react: { label: "React", color: "#61DAFB" },
  typescript: { label: "TypeScript", color: "#3178C6" },
  tailwind: { label: "Tailwind", color: "#06B6D4" },
  prisma: { label: "Prisma", color: "#2D3748" },
  openai: { label: "OpenAI", color: "#00A67E" },
  anthropic: { label: "Claude AI", color: "#D97706" },
  supabase: { label: "Supabase", color: "#3FCF8E" },
  vercel: { label: "Vercel", color: "#000000" },
  stripe: { label: "Stripe", color: "#635BFF" },
  aws: { label: "AWS", color: "#FF9900" },
  node: { label: "Node.js", color: "#339933" },
  python: { label: "Python", color: "#3776AB" },
  langchain: { label: "LangChain", color: "#1C3C3C" },
  ffmpeg: { label: "FFmpeg", color: "#007808" },
  websocket: { label: "WebSocket", color: "#F7DF1E" },
};

// Category display info
export const categoryInfo: Record<
  ProjectCategory,
  { label: string; color: string; icon: string }
> = {
  "ai-tools": { label: "AI Tools", color: "#8b5cf6", icon: "🤖" },
  productivity: { label: "Productivity", color: "#06b6d4", icon: "⚡" },
  creative: { label: "Creative", color: "#f97316", icon: "🎨" },
  business: { label: "Business", color: "#10b981", icon: "💼" },
  developer: { label: "Developer", color: "#6366f1", icon: "💻" },
};

// Helper to get related projects
export function getRelatedProjects(projectId: string): Project[] {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return [];
  return project.relatedProjects
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => p !== undefined);
}

// Helper to get projects by category
export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category);
}
