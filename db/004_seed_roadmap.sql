-- ============================================================================
-- Dollar Store - Seed Roadmap Milestones
-- Supabase PostgreSQL
-- ============================================================================

-- Get the 2026 roadmap year ID
-- Note: In production, you'd use a variable or subquery
-- For Supabase, we'll use a CTE pattern

-- ============================================================================
-- ROADMAP MILESTONES
-- ============================================================================

WITH year_2026 AS (
  SELECT id FROM roadmap_years WHERE year = 2026
)
INSERT INTO roadmap_milestones (project_id, roadmap_year_id, quarter, target_progress, milestone_label)
SELECT project_id, year_2026.id, quarter, target_progress, milestone_label
FROM year_2026, (VALUES
  -- Vibeman
  ('vibeman', 'Q1'::quarter, 80, 'Core Engine'),
  ('vibeman', 'Q2'::quarter, 90, 'Beta Release'),
  ('vibeman', 'Q3'::quarter, 95, 'Polish'),
  ('vibeman', 'Q4'::quarter, 100, 'Launch'),

  -- Bill Pilot
  ('fa', 'Q1'::quarter, 55, 'UI Complete'),
  ('fa', 'Q2'::quarter, 75, 'Payments'),
  ('fa', 'Q3'::quarter, 90, 'Testing'),
  ('fa', 'Q4'::quarter, 100, 'Public Beta'),

  -- Hyper
  ('hyper', 'Q1'::quarter, 100, 'Feature Pack 1'),
  ('hyper', 'Q2'::quarter, 100, 'Mobile'),
  ('hyper', 'Q3'::quarter, 100, 'Multiplayer'),
  ('hyper', 'Q4'::quarter, 100, 'Premium'),

  -- Time Pulse
  ('nexus', 'Q1'::quarter, 65, 'Dashboard MVP'),
  ('nexus', 'Q2'::quarter, 80, 'Analytics'),
  ('nexus', 'Q3'::quarter, 92, 'Wellness'),
  ('nexus', 'Q4'::quarter, 100, 'Enterprise'),

  -- Aidio Gen
  ('sentinel', 'Q1'::quarter, 50, 'Audio Core'),
  ('sentinel', 'Q2'::quarter, 70, 'Mixing Tools'),
  ('sentinel', 'Q3'::quarter, 88, 'Collaboration'),
  ('sentinel', 'Q4'::quarter, 100, 'Public Launch'),

  -- Aj Kju
  ('simple-crm', 'Q1'::quarter, 55, 'CRM Core'),
  ('simple-crm', 'Q2'::quarter, 72, 'Invoicing'),
  ('simple-crm', 'Q3'::quarter, 88, 'Time Tracking'),
  ('simple-crm', 'Q4'::quarter, 100, 'Mobile App'),

  -- Paper Craft
  ('pdf-toolkit', 'Q1'::quarter, 50, 'PDF Engine'),
  ('pdf-toolkit', 'Q2'::quarter, 70, 'Batch Ops'),
  ('pdf-toolkit', 'Q3'::quarter, 88, 'API Release'),
  ('pdf-toolkit', 'Q4'::quarter, 100, 'Integrations'),

  -- Postmaniac
  ('newsletter', 'Q1'::quarter, 65, 'Template Builder'),
  ('newsletter', 'Q2'::quarter, 80, 'Analytics'),
  ('newsletter', 'Q3'::quarter, 92, 'Automation'),
  ('newsletter', 'Q4'::quarter, 100, 'Scale'),

  -- Mouse of Cards
  ('social-scheduler', 'Q1'::quarter, 45, 'Multi-Platform'),
  ('social-scheduler', 'Q2'::quarter, 65, 'Scheduling AI'),
  ('social-scheduler', 'Q3'::quarter, 85, 'Engagement'),
  ('social-scheduler', 'Q4'::quarter, 100, 'Enterprise'),

  -- Meat Me
  ('appointments', 'Q1'::quarter, 75, 'Booking Core'),
  ('appointments', 'Q2'::quarter, 88, 'Payments'),
  ('appointments', 'Q3'::quarter, 95, 'Reminders'),
  ('appointments', 'Q4'::quarter, 100, 'Public Launch')
) AS data(project_id, quarter, target_progress, milestone_label);

-- ============================================================================
-- MILESTONE DELIVERABLES
-- ============================================================================

-- Helper: Insert deliverables for milestones
-- We need to reference the milestone IDs, so we'll use a pattern with subqueries

-- Vibeman Q1 deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES
  ('AI Review Module', 1),
  ('Task Automation', 2)
) AS d(label, display_order)
WHERE m.project_id = 'vibeman' AND m.quarter = 'Q1' AND y.year = 2026;

-- Vibeman Q2 deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES
  ('User Testing', 1),
  ('Feedback Integration', 2)
) AS d(label, display_order)
WHERE m.project_id = 'vibeman' AND m.quarter = 'Q2' AND y.year = 2026;

-- Vibeman Q3 deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES
  ('Performance Optimization', 1),
  ('Documentation', 2)
) AS d(label, display_order)
WHERE m.project_id = 'vibeman' AND m.quarter = 'Q3' AND y.year = 2026;

-- Vibeman Q4 deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES
  ('Production Deploy', 1),
  ('Marketing', 2)
) AS d(label, display_order)
WHERE m.project_id = 'vibeman' AND m.quarter = 'Q4' AND y.year = 2026;

-- Bill Pilot deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Invoice Editor', 1), ('Dashboard', 2)) AS d(label, display_order)
WHERE m.project_id = 'fa' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Stripe Integration', 1), ('Auto-billing', 2)) AS d(label, display_order)
WHERE m.project_id = 'fa' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('QA Rounds', 1), ('Bug Fixes', 2)) AS d(label, display_order)
WHERE m.project_id = 'fa' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Beta Launch', 1), ('User Onboarding', 2)) AS d(label, display_order)
WHERE m.project_id = 'fa' AND m.quarter = 'Q4' AND y.year = 2026;

-- Hyper deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('New Story Types', 1), ('Save System', 2)) AS d(label, display_order)
WHERE m.project_id = 'hyper' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Mobile Support', 1), ('Offline Mode', 2)) AS d(label, display_order)
WHERE m.project_id = 'hyper' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Co-op Stories', 1), ('Real-time Sync', 2)) AS d(label, display_order)
WHERE m.project_id = 'hyper' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Premium Tier', 1), ('Custom Themes', 2)) AS d(label, display_order)
WHERE m.project_id = 'hyper' AND m.quarter = 'Q4' AND y.year = 2026;
