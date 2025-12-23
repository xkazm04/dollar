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
