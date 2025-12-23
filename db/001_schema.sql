-- ============================================================================
-- Dollar Store - Roadmap Database Schema
-- Supabase PostgreSQL
-- ============================================================================

-- ============================================================================
-- ENUM TYPES
-- ============================================================================

-- Project status enum
CREATE TYPE project_status AS ENUM ('live', 'development');

-- Project category enum
CREATE TYPE project_category AS ENUM (
  'ai-tools',
  'productivity',
  'creative',
  'business',
  'developer'
);

-- Tech stack enum
CREATE TYPE tech_stack AS ENUM (
  'nextjs',
  'react',
  'typescript',
  'tailwind',
  'prisma',
  'openai',
  'anthropic',
  'supabase',
  'vercel',
  'stripe',
  'aws',
  'node',
  'python',
  'langchain',
  'ffmpeg',
  'websocket'
);

-- Quarter enum
CREATE TYPE quarter AS ENUM ('Q1', 'Q2', 'Q3', 'Q4');

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- Projects table
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL, -- Lucide icon name (e.g., 'Bot', 'FileText')
  status project_status NOT NULL DEFAULT 'development',
  progress INTEGER CHECK (progress >= 0 AND progress <= 100),
  url TEXT,
  gradient TEXT NOT NULL, -- Tailwind gradient classes
  accent_color TEXT NOT NULL, -- Hex color code
  category project_category NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Project features table
CREATE TABLE project_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  description TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(project_id, label)
);

-- Project tech stack junction table
CREATE TABLE project_tech_stack (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  tech tech_stack NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE(project_id, tech)
);

-- Related projects junction table (self-referencing many-to-many)
CREATE TABLE project_relations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  related_project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(project_id, related_project_id),
  CHECK (project_id != related_project_id)
);

-- ============================================================================
-- ROADMAP TABLES
-- ============================================================================

-- Roadmap years table (allows multiple year roadmaps)
CREATE TABLE roadmap_years (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  year INTEGER NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(year)
);

-- Roadmap milestones table
CREATE TABLE roadmap_milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  roadmap_year_id UUID NOT NULL REFERENCES roadmap_years(id) ON DELETE CASCADE,
  quarter quarter NOT NULL,
  target_progress INTEGER NOT NULL CHECK (target_progress >= 0 AND target_progress <= 100),
  milestone_label TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(project_id, roadmap_year_id, quarter)
);

-- Milestone deliverables table
CREATE TABLE milestone_deliverables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  milestone_id UUID NOT NULL REFERENCES roadmap_milestones(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- USER INTERACTION TABLES
-- ============================================================================

-- Feature upvotes table (replaces localStorage)
CREATE TABLE feature_upvotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feature_id UUID NOT NULL REFERENCES project_features(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id TEXT, -- For anonymous users
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(feature_id, user_id),
  UNIQUE(feature_id, session_id),
  CHECK (user_id IS NOT NULL OR session_id IS NOT NULL)
);

-- Feature upvote counts (materialized view for performance)
CREATE TABLE feature_upvote_counts (
  feature_id UUID PRIMARY KEY REFERENCES project_features(id) ON DELETE CASCADE,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_roadmap_milestones_updated_at
  BEFORE UPDATE ON roadmap_milestones
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- UPVOTE COUNT TRIGGER
-- ============================================================================

CREATE OR REPLACE FUNCTION update_feature_upvote_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO feature_upvote_counts (feature_id, count, updated_at)
    VALUES (NEW.feature_id, 1, NOW())
    ON CONFLICT (feature_id)
    DO UPDATE SET count = feature_upvote_counts.count + 1, updated_at = NOW();
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE feature_upvote_counts
    SET count = GREATEST(0, count - 1), updated_at = NOW()
    WHERE feature_id = OLD.feature_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_upvote_count_on_insert
  AFTER INSERT ON feature_upvotes
  FOR EACH ROW EXECUTE FUNCTION update_feature_upvote_count();

CREATE TRIGGER update_upvote_count_on_delete
  AFTER DELETE ON feature_upvotes
  FOR EACH ROW EXECUTE FUNCTION update_feature_upvote_count();
