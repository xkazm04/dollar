import type { ProjectRoadmap } from "./types";

export const roadmapData: ProjectRoadmap[] = [
  {
    projectId: "vibeman",
    quarters: [
      { quarter: "Q1", targetProgress: 80, milestoneLabel: "Core Engine", keyDeliverables: ["AI Review Module", "Task Automation"] },
      { quarter: "Q2", targetProgress: 90, milestoneLabel: "Beta Release", keyDeliverables: ["User Testing", "Feedback Integration"] },
      { quarter: "Q3", targetProgress: 95, milestoneLabel: "Polish", keyDeliverables: ["Performance Optimization", "Documentation"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Launch", keyDeliverables: ["Production Deploy", "Marketing"] },
    ],
  },
  {
    projectId: "fa",
    quarters: [
      { quarter: "Q1", targetProgress: 55, milestoneLabel: "UI Complete", keyDeliverables: ["Invoice Editor", "Dashboard"] },
      { quarter: "Q2", targetProgress: 75, milestoneLabel: "Payments", keyDeliverables: ["Stripe Integration", "Auto-billing"] },
      { quarter: "Q3", targetProgress: 90, milestoneLabel: "Testing", keyDeliverables: ["QA Rounds", "Bug Fixes"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Public Beta", keyDeliverables: ["Beta Launch", "User Onboarding"] },
    ],
  },
  {
    projectId: "hyper",
    quarters: [
      { quarter: "Q1", targetProgress: 100, milestoneLabel: "Feature Pack 1", keyDeliverables: ["New Story Types", "Save System"] },
      { quarter: "Q2", targetProgress: 100, milestoneLabel: "Mobile", keyDeliverables: ["Mobile Support", "Offline Mode"] },
      { quarter: "Q3", targetProgress: 100, milestoneLabel: "Multiplayer", keyDeliverables: ["Co-op Stories", "Real-time Sync"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Premium", keyDeliverables: ["Premium Tier", "Custom Themes"] },
    ],
  },
  {
    projectId: "nexus",
    quarters: [
      { quarter: "Q1", targetProgress: 65, milestoneLabel: "Dashboard MVP", keyDeliverables: ["Time Tracking", "Focus Mode"] },
      { quarter: "Q2", targetProgress: 80, milestoneLabel: "Analytics", keyDeliverables: ["Productivity Metrics", "Reports"] },
      { quarter: "Q3", targetProgress: 92, milestoneLabel: "Wellness", keyDeliverables: ["Break Reminders", "Health Tips"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Enterprise", keyDeliverables: ["Team Features", "Admin Panel"] },
    ],
  },
  {
    projectId: "sentinel",
    quarters: [
      { quarter: "Q1", targetProgress: 50, milestoneLabel: "Audio Core", keyDeliverables: ["Playback Engine", "Waveform View"] },
      { quarter: "Q2", targetProgress: 70, milestoneLabel: "Mixing Tools", keyDeliverables: ["Crossfade", "Effects"] },
      { quarter: "Q3", targetProgress: 88, milestoneLabel: "Collaboration", keyDeliverables: ["Shared Sets", "Comments"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Public Launch", keyDeliverables: ["App Store", "Marketing"] },
    ],
  },
  {
    projectId: "simple-crm",
    quarters: [
      { quarter: "Q1", targetProgress: 55, milestoneLabel: "CRM Core", keyDeliverables: ["Contact Management", "Pipeline View"] },
      { quarter: "Q2", targetProgress: 72, milestoneLabel: "Invoicing", keyDeliverables: ["Invoice Generator", "Payment Links"] },
      { quarter: "Q3", targetProgress: 88, milestoneLabel: "Time Tracking", keyDeliverables: ["Project Timers", "Reports"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Mobile App", keyDeliverables: ["iOS/Android", "Push Notifications"] },
    ],
  },
  {
    projectId: "pdf-toolkit",
    quarters: [
      { quarter: "Q1", targetProgress: 50, milestoneLabel: "PDF Engine", keyDeliverables: ["Core Processing", "File Upload"] },
      { quarter: "Q2", targetProgress: 70, milestoneLabel: "Batch Ops", keyDeliverables: ["Merge/Split", "Compression"] },
      { quarter: "Q3", targetProgress: 88, milestoneLabel: "API Release", keyDeliverables: ["REST API", "SDK"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Integrations", keyDeliverables: ["Zapier", "Webhooks"] },
    ],
  },
  {
    projectId: "newsletter",
    quarters: [
      { quarter: "Q1", targetProgress: 65, milestoneLabel: "Template Builder", keyDeliverables: ["Drag & Drop", "Templates"] },
      { quarter: "Q2", targetProgress: 80, milestoneLabel: "Analytics", keyDeliverables: ["Open Rates", "Click Tracking"] },
      { quarter: "Q3", targetProgress: 92, milestoneLabel: "Automation", keyDeliverables: ["Drip Campaigns", "Segments"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Scale", keyDeliverables: ["High Volume", "Deliverability"] },
    ],
  },
  {
    projectId: "social-scheduler",
    quarters: [
      { quarter: "Q1", targetProgress: 45, milestoneLabel: "Multi-Platform", keyDeliverables: ["Twitter/X", "LinkedIn"] },
      { quarter: "Q2", targetProgress: 65, milestoneLabel: "Scheduling AI", keyDeliverables: ["Best Time to Post", "Queue"] },
      { quarter: "Q3", targetProgress: 85, milestoneLabel: "Engagement", keyDeliverables: ["Analytics", "Inbox"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Enterprise", keyDeliverables: ["Team Roles", "Approvals"] },
    ],
  },
  {
    projectId: "appointments",
    quarters: [
      { quarter: "Q1", targetProgress: 75, milestoneLabel: "Booking Core", keyDeliverables: ["Calendar Sync", "Availability"] },
      { quarter: "Q2", targetProgress: 88, milestoneLabel: "Payments", keyDeliverables: ["Deposits", "Refunds"] },
      { quarter: "Q3", targetProgress: 95, milestoneLabel: "Reminders", keyDeliverables: ["SMS/Email", "Follow-ups"] },
      { quarter: "Q4", targetProgress: 100, milestoneLabel: "Public Launch", keyDeliverables: ["Marketing", "Support"] },
    ],
  },
];

export function getRoadmapForProject(projectId: string): ProjectRoadmap | undefined {
  return roadmapData.find((r) => r.projectId === projectId);
}
