-- ============================================================================
-- Dollar Store - Indexes and Row Level Security
-- Supabase PostgreSQL
-- ============================================================================

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Projects indexes
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_display_order ON projects(display_order);
CREATE INDEX idx_projects_is_featured ON projects(is_featured) WHERE is_featured = true;

-- Project features indexes
CREATE INDEX idx_project_features_project_id ON project_features(project_id);
CREATE INDEX idx_project_features_display_order ON project_features(project_id, display_order);

-- Project tech stack indexes
CREATE INDEX idx_project_tech_stack_project_id ON project_tech_stack(project_id);
CREATE INDEX idx_project_tech_stack_tech ON project_tech_stack(tech);

-- Project relations indexes
CREATE INDEX idx_project_relations_project_id ON project_relations(project_id);
CREATE INDEX idx_project_relations_related_id ON project_relations(related_project_id);

-- Roadmap milestones indexes
CREATE INDEX idx_roadmap_milestones_project_id ON roadmap_milestones(project_id);
CREATE INDEX idx_roadmap_milestones_year_id ON roadmap_milestones(roadmap_year_id);
CREATE INDEX idx_roadmap_milestones_quarter ON roadmap_milestones(quarter);
CREATE INDEX idx_roadmap_milestones_composite ON roadmap_milestones(project_id, roadmap_year_id, quarter);

-- Milestone deliverables indexes
CREATE INDEX idx_milestone_deliverables_milestone_id ON milestone_deliverables(milestone_id);
CREATE INDEX idx_milestone_deliverables_order ON milestone_deliverables(milestone_id, display_order);

-- Feature upvotes indexes
CREATE INDEX idx_feature_upvotes_feature_id ON feature_upvotes(feature_id);
CREATE INDEX idx_feature_upvotes_user_id ON feature_upvotes(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_feature_upvotes_session_id ON feature_upvotes(session_id) WHERE session_id IS NOT NULL;

-- ============================================================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_tech_stack ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE milestone_deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE feature_upvotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE feature_upvote_counts ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PUBLIC READ POLICIES (anyone can read roadmap data)
-- ============================================================================

-- Projects: public read
CREATE POLICY "Projects are viewable by everyone"
  ON projects FOR SELECT
  USING (true);

-- Project features: public read
CREATE POLICY "Project features are viewable by everyone"
  ON project_features FOR SELECT
  USING (true);

-- Project tech stack: public read
CREATE POLICY "Project tech stack is viewable by everyone"
  ON project_tech_stack FOR SELECT
  USING (true);

-- Project relations: public read
CREATE POLICY "Project relations are viewable by everyone"
  ON project_relations FOR SELECT
  USING (true);

-- Roadmap years: public read
CREATE POLICY "Roadmap years are viewable by everyone"
  ON roadmap_years FOR SELECT
  USING (true);

-- Roadmap milestones: public read
CREATE POLICY "Roadmap milestones are viewable by everyone"
  ON roadmap_milestones FOR SELECT
  USING (true);

-- Milestone deliverables: public read
CREATE POLICY "Milestone deliverables are viewable by everyone"
  ON milestone_deliverables FOR SELECT
  USING (true);

-- Feature upvote counts: public read
CREATE POLICY "Feature upvote counts are viewable by everyone"
  ON feature_upvote_counts FOR SELECT
  USING (true);

-- ============================================================================
-- UPVOTE POLICIES (users can manage their own upvotes)
-- ============================================================================

-- Authenticated users can view their own upvotes
CREATE POLICY "Users can view their own upvotes"
  ON feature_upvotes FOR SELECT
  USING (
    auth.uid() = user_id OR
    session_id IS NOT NULL -- Allow session-based lookups
  );

-- Authenticated users can insert upvotes
CREATE POLICY "Users can insert upvotes"
  ON feature_upvotes FOR INSERT
  WITH CHECK (
    auth.uid() = user_id OR
    (auth.uid() IS NULL AND session_id IS NOT NULL)
  );

-- Users can delete their own upvotes
CREATE POLICY "Users can delete their own upvotes"
  ON feature_upvotes FOR DELETE
  USING (
    auth.uid() = user_id OR
    session_id IS NOT NULL
  );

-- ============================================================================
-- ADMIN POLICIES (for authenticated admin users)
-- Note: You'll need to create an admin role or use Supabase Dashboard
-- ============================================================================

-- Example: Admin can manage all data
-- These policies check for a custom claim 'role' = 'admin' in the JWT
-- You can set this up in Supabase Authentication settings

-- CREATE POLICY "Admins can manage projects"
--   ON projects FOR ALL
--   USING (auth.jwt() ->> 'role' = 'admin');

-- For now, use Supabase Dashboard or service role key for admin operations
