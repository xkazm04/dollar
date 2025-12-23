-- ============================================================================
-- Dollar Store - Seed Data
-- Supabase PostgreSQL
-- ============================================================================

-- ============================================================================
-- ROADMAP YEAR
-- ============================================================================

INSERT INTO roadmap_years (year, is_active) VALUES
  (2026, true);

-- ============================================================================
-- PROJECTS
-- ============================================================================

INSERT INTO projects (id, name, short_name, description, icon_name, status, progress, url, gradient, accent_color, category, display_order, is_featured) VALUES
  ('vibeman', 'Vibeman', 'Vibeman', 'Automated software development manager. Orchestrate your entire dev workflow with AI-powered insights, task automation, and intelligent code review.', 'Bot', 'development', 72, NULL, 'from-violet-500 to-purple-600', '#8b5cf6', 'developer', 1, true),
  ('fa', 'Bill Pilot', 'Bill Pilot', 'Invoice management reimagined. Create, track, and automate your billing with smart categorization and financial insights powered by AI.', 'FileText', 'development', 45, NULL, 'from-emerald-500 to-teal-600', '#10b981', 'business', 2, true),
  ('hyper', 'Hyper', 'Hyper', 'Create your adventure stories with the help of AI. Interactive narrative engine that adapts to your choices and generates unique story paths.', 'BookOpen', 'live', NULL, 'https://hyper.dollarstore.dev', 'from-orange-500 to-red-600', '#f97316', 'creative', 3, true),
  ('nexus', 'Time Pulse', 'Time Pulse', 'Personal timetracking and productivity dashboard for remote workers. Visualize your workday with personalized insights, focus metrics, and wellness recommendations.', 'Zap', 'development', 52, NULL, 'from-cyan-500 to-blue-600', '#06b6d4', 'productivity', 4, true),
  ('sentinel', 'Aidio Gen', 'Aidio Gen', 'Create and manage your music sets with an intuitive interface. Mix, organize, and share your custom playlists and audio compositions with collaborative features.', 'Shield', 'development', 38, NULL, 'from-red-500 to-rose-600', '#ef4444', 'creative', 5, true),
  ('simple-crm', 'Aj Kju', 'Aj Kju', 'CRM tailored for freelancers and small businesses with built-in time tracking and client management.', 'Users', 'development', 40, NULL, 'from-indigo-500 to-violet-600', '#6366f1', 'business', 6, false),
  ('pdf-toolkit', 'Paper Craft', 'Paper Craft', 'Lightweight PDF toolkit for merging, splitting, compressing, and annotating documents programmatically.', 'FileText', 'development', 35, NULL, 'from-stone-500 to-gray-600', '#6b7280', 'productivity', 7, false),
  ('newsletter', 'Postmaniac', 'Postmaniac', 'Email newsletter and campaign sender with templates, analytics, and scheduling for small teams.', 'Mail', 'development', 54, NULL, 'from-sky-500 to-cyan-600', '#0ea5e9', 'business', 8, false),
  ('social-scheduler', 'Mouse of Cards', 'MOC', 'Schedule and publish posts across social platforms, preview feeds, and track engagement in one place.', 'Calendar', 'development', 30, NULL, 'from-pink-500 to-rose-600', '#f43f5e', 'business', 9, false),
  ('appointments', 'Meat Me', 'Meat Me', 'Online appointment scheduling with availability management, reminders, and booking workflows.', 'CalendarCheck', 'development', 65, NULL, 'from-emerald-500 to-green-600', '#10b981', 'productivity', 10, false);

-- ============================================================================
-- PROJECT FEATURES
-- ============================================================================

-- Vibeman features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('vibeman', 'AI Code Review', 'Intelligent PR analysis', 1),
  ('vibeman', 'Task Automation', 'Workflow orchestration', 2),
  ('vibeman', 'Dev Insights', 'Productivity analytics', 3);

-- Bill Pilot features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('fa', 'Smart Categorization', 'AI-powered sorting', 1),
  ('fa', 'Payment Tracking', 'Real-time status', 2),
  ('fa', 'Financial Insights', 'Spending analytics', 3);

-- Hyper features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('hyper', 'Branching Stories', 'Dynamic narratives', 1),
  ('hyper', 'AI Generation', 'Infinite possibilities', 2),
  ('hyper', 'Save Progress', 'Continue anytime', 3);

-- Time Pulse features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('nexus', 'Focus Metrics', 'Deep work tracking', 1),
  ('nexus', 'Wellness Tips', 'Break reminders', 2),
  ('nexus', 'Visual Reports', 'Weekly insights', 3);

-- Aidio Gen features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('sentinel', 'Audio Mixing', 'Seamless transitions', 1),
  ('sentinel', 'Collaboration', 'Real-time sharing', 2),
  ('sentinel', 'Export Options', 'Multiple formats', 3);

-- Aj Kju features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('simple-crm', 'Client Portal', 'Self-service access', 1),
  ('simple-crm', 'Time Tracking', 'Built-in timers', 2),
  ('simple-crm', 'Invoicing', 'One-click billing', 3);

-- Paper Craft features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('pdf-toolkit', 'Merge & Split', 'Combine or separate', 1),
  ('pdf-toolkit', 'Compression', 'Reduce file size', 2),
  ('pdf-toolkit', 'Annotations', 'Add notes & marks', 3);

-- Postmaniac features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('newsletter', 'Templates', 'Ready-made designs', 1),
  ('newsletter', 'Analytics', 'Open & click rates', 2),
  ('newsletter', 'Scheduling', 'Timed delivery', 3);

-- Mouse of Cards features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('social-scheduler', 'Multi-Platform', 'All socials in one', 1),
  ('social-scheduler', 'Feed Preview', 'See before posting', 2),
  ('social-scheduler', 'Engagement', 'Track performance', 3);

-- Meat Me features
INSERT INTO project_features (project_id, label, description, display_order) VALUES
  ('appointments', 'Availability', 'Set your schedule', 1),
  ('appointments', 'Reminders', 'Auto notifications', 2),
  ('appointments', 'Payments', 'Collect deposits', 3);

-- ============================================================================
-- PROJECT TECH STACK
-- ============================================================================

-- Vibeman tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('vibeman', 'nextjs', 1),
  ('vibeman', 'typescript', 2),
  ('vibeman', 'anthropic', 3),
  ('vibeman', 'langchain', 4),
  ('vibeman', 'prisma', 5);

-- Bill Pilot tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('fa', 'nextjs', 1),
  ('fa', 'typescript', 2),
  ('fa', 'openai', 3),
  ('fa', 'stripe', 4),
  ('fa', 'supabase', 5);

-- Hyper tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('hyper', 'nextjs', 1),
  ('hyper', 'typescript', 2),
  ('hyper', 'anthropic', 3),
  ('hyper', 'supabase', 4),
  ('hyper', 'vercel', 5);

-- Time Pulse tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('nexus', 'nextjs', 1),
  ('nexus', 'typescript', 2),
  ('nexus', 'react', 3),
  ('nexus', 'supabase', 4),
  ('nexus', 'vercel', 5);

-- Aidio Gen tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('sentinel', 'nextjs', 1),
  ('sentinel', 'typescript', 2),
  ('sentinel', 'ffmpeg', 3),
  ('sentinel', 'supabase', 4),
  ('sentinel', 'websocket', 5);

-- Aj Kju tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('simple-crm', 'nextjs', 1),
  ('simple-crm', 'typescript', 2),
  ('simple-crm', 'prisma', 3),
  ('simple-crm', 'supabase', 4),
  ('simple-crm', 'stripe', 5);

-- Paper Craft tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('pdf-toolkit', 'nextjs', 1),
  ('pdf-toolkit', 'typescript', 2),
  ('pdf-toolkit', 'node', 3),
  ('pdf-toolkit', 'aws', 4);

-- Postmaniac tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('newsletter', 'nextjs', 1),
  ('newsletter', 'typescript', 2),
  ('newsletter', 'react', 3),
  ('newsletter', 'supabase', 4),
  ('newsletter', 'aws', 5);

-- Mouse of Cards tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('social-scheduler', 'nextjs', 1),
  ('social-scheduler', 'typescript', 2),
  ('social-scheduler', 'react', 3),
  ('social-scheduler', 'supabase', 4),
  ('social-scheduler', 'vercel', 5);

-- Meat Me tech stack
INSERT INTO project_tech_stack (project_id, tech, display_order) VALUES
  ('appointments', 'nextjs', 1),
  ('appointments', 'typescript', 2),
  ('appointments', 'supabase', 3),
  ('appointments', 'stripe', 4),
  ('appointments', 'vercel', 5);

-- ============================================================================
-- PROJECT RELATIONS
-- ============================================================================

INSERT INTO project_relations (project_id, related_project_id) VALUES
  ('vibeman', 'simple-crm'),
  ('vibeman', 'nexus'),
  ('fa', 'simple-crm'),
  ('fa', 'pdf-toolkit'),
  ('hyper', 'sentinel'),
  ('nexus', 'simple-crm'),
  ('nexus', 'appointments'),
  ('nexus', 'vibeman'),
  ('sentinel', 'hyper'),
  ('simple-crm', 'fa'),
  ('simple-crm', 'nexus'),
  ('simple-crm', 'appointments'),
  ('pdf-toolkit', 'fa'),
  ('newsletter', 'social-scheduler'),
  ('social-scheduler', 'newsletter'),
  ('appointments', 'nexus'),
  ('appointments', 'simple-crm');
