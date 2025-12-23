-- ============================================================================
-- Dollar Store - Seed Remaining Deliverables
-- Supabase PostgreSQL
-- ============================================================================

-- Time Pulse deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Time Tracking', 1), ('Focus Mode', 2)) AS d(label, display_order)
WHERE m.project_id = 'nexus' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Productivity Metrics', 1), ('Reports', 2)) AS d(label, display_order)
WHERE m.project_id = 'nexus' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Break Reminders', 1), ('Health Tips', 2)) AS d(label, display_order)
WHERE m.project_id = 'nexus' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Team Features', 1), ('Admin Panel', 2)) AS d(label, display_order)
WHERE m.project_id = 'nexus' AND m.quarter = 'Q4' AND y.year = 2026;

-- Aidio Gen deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Playback Engine', 1), ('Waveform View', 2)) AS d(label, display_order)
WHERE m.project_id = 'sentinel' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Crossfade', 1), ('Effects', 2)) AS d(label, display_order)
WHERE m.project_id = 'sentinel' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Shared Sets', 1), ('Comments', 2)) AS d(label, display_order)
WHERE m.project_id = 'sentinel' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('App Store', 1), ('Marketing', 2)) AS d(label, display_order)
WHERE m.project_id = 'sentinel' AND m.quarter = 'Q4' AND y.year = 2026;

-- Aj Kju deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Contact Management', 1), ('Pipeline View', 2)) AS d(label, display_order)
WHERE m.project_id = 'simple-crm' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Invoice Generator', 1), ('Payment Links', 2)) AS d(label, display_order)
WHERE m.project_id = 'simple-crm' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Project Timers', 1), ('Reports', 2)) AS d(label, display_order)
WHERE m.project_id = 'simple-crm' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('iOS/Android', 1), ('Push Notifications', 2)) AS d(label, display_order)
WHERE m.project_id = 'simple-crm' AND m.quarter = 'Q4' AND y.year = 2026;

-- Paper Craft deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Core Processing', 1), ('File Upload', 2)) AS d(label, display_order)
WHERE m.project_id = 'pdf-toolkit' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Merge/Split', 1), ('Compression', 2)) AS d(label, display_order)
WHERE m.project_id = 'pdf-toolkit' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('REST API', 1), ('SDK', 2)) AS d(label, display_order)
WHERE m.project_id = 'pdf-toolkit' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Zapier', 1), ('Webhooks', 2)) AS d(label, display_order)
WHERE m.project_id = 'pdf-toolkit' AND m.quarter = 'Q4' AND y.year = 2026;

-- Postmaniac deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Drag & Drop', 1), ('Templates', 2)) AS d(label, display_order)
WHERE m.project_id = 'newsletter' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Open Rates', 1), ('Click Tracking', 2)) AS d(label, display_order)
WHERE m.project_id = 'newsletter' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Drip Campaigns', 1), ('Segments', 2)) AS d(label, display_order)
WHERE m.project_id = 'newsletter' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('High Volume', 1), ('Deliverability', 2)) AS d(label, display_order)
WHERE m.project_id = 'newsletter' AND m.quarter = 'Q4' AND y.year = 2026;

-- Mouse of Cards deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Twitter/X', 1), ('LinkedIn', 2)) AS d(label, display_order)
WHERE m.project_id = 'social-scheduler' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Best Time to Post', 1), ('Queue', 2)) AS d(label, display_order)
WHERE m.project_id = 'social-scheduler' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Analytics', 1), ('Inbox', 2)) AS d(label, display_order)
WHERE m.project_id = 'social-scheduler' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Team Roles', 1), ('Approvals', 2)) AS d(label, display_order)
WHERE m.project_id = 'social-scheduler' AND m.quarter = 'Q4' AND y.year = 2026;

-- Meat Me deliverables
INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Calendar Sync', 1), ('Availability', 2)) AS d(label, display_order)
WHERE m.project_id = 'appointments' AND m.quarter = 'Q1' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Deposits', 1), ('Refunds', 2)) AS d(label, display_order)
WHERE m.project_id = 'appointments' AND m.quarter = 'Q2' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('SMS/Email', 1), ('Follow-ups', 2)) AS d(label, display_order)
WHERE m.project_id = 'appointments' AND m.quarter = 'Q3' AND y.year = 2026;

INSERT INTO milestone_deliverables (milestone_id, label, display_order)
SELECT m.id, d.label, d.display_order
FROM roadmap_milestones m
JOIN roadmap_years y ON m.roadmap_year_id = y.id
CROSS JOIN (VALUES ('Marketing', 1), ('Support', 2)) AS d(label, display_order)
WHERE m.project_id = 'appointments' AND m.quarter = 'Q4' AND y.year = 2026;

-- ============================================================================
-- Initialize upvote counts for all features (starting at 0)
-- ============================================================================

INSERT INTO feature_upvote_counts (feature_id, count)
SELECT id, 0 FROM project_features;
