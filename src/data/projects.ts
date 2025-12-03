import {
  Sparkles,
  FileText,
  BookOpen,
  Bot,
  Zap,
  Globe,
  Shield,
  Palette,
  MessageSquare,
  Layers,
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
    name: "FA",
    shortName: "Invoice",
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
    name: "Nexus",
    shortName: "NX",
    description:
      "Universal API gateway for AI models. Connect to any LLM with a single interface, automatic fallbacks, and intelligent load balancing.",
    icon: Zap,
    status: "development",
    progress: 28,
    gradient: "from-cyan-500 to-blue-600",
    accentColor: "#06b6d4",
  },
  {
    id: "sentinel",
    name: "Sentinel",
    shortName: "SN",
    description:
      "AI-powered security monitoring for your applications. Real-time threat detection, anomaly analysis, and automated incident response.",
    icon: Shield,
    status: "development",
    progress: 15,
    gradient: "from-red-500 to-rose-600",
    accentColor: "#ef4444",
  },
  {
    id: "canvas",
    name: "Canvas",
    shortName: "CV",
    description:
      "Generative design studio. Create stunning visuals, UI components, and brand assets with AI assistance and real-time collaboration.",
    icon: Palette,
    status: "development",
    progress: 55,
    gradient: "from-pink-500 to-fuchsia-600",
    accentColor: "#ec4899",
  },
  {
    id: "echo",
    name: "Vaai",
    shortName: "Vaai",
    description:
      "Intelligent conversation analytics. Extract insights from customer interactions, sentiment analysis, and automated response suggestions.",
    icon: MessageSquare,
    status: "development",
    progress: 38,
    gradient: "from-amber-500 to-yellow-600",
    accentColor: "#f59e0b",
  },
  {
    id: "goat",
    name: "GOAT",
    shortName: "G.O.A.T",
    description:
      "Multi-cloud orchestration platform. Deploy, scale, and manage applications across providers with AI-optimized resource allocation.",
    icon: Globe,
    status: "development",
    progress: 62,
    gradient: "from-indigo-500 to-violet-600",
    accentColor: "#6366f1",
  },
  {
    id: "flux",
    name: "Flux",
    shortName: "FX",
    description:
      "Real-time data pipeline builder. Visual flow designer for ETL processes with AI-powered data transformation and quality checks.",
    icon: Layers,
    status: "development",
    progress: 20,
    gradient: "from-lime-500 to-green-600",
    accentColor: "#84cc16",
  },
  {
    id: "spark",
    name: "Spark",
    shortName: "SP",
    description:
      "AI content generation suite. Blog posts, marketing copy, and documentation created with your brand voice and style guidelines.",
    icon: Sparkles,
    status: "development",
    progress: 48,
    gradient: "from-sky-500 to-cyan-600",
    accentColor: "#0ea5e9",
  },
];

// Featured 5 projects for compact orbit view
export const featuredProjects: Project[] = [
  projects[0], // Vibeman
  projects[1], // FA
  projects[2], // Hyper
  projects[5], // Canvas
  projects[7], // GOAT
];
