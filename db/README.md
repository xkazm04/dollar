# Dollar Store Database Schema

Supabase PostgreSQL schema for the roadmap feature.

## Files

Execute SQL files in order:

| File | Description |
|------|-------------|
| `001_schema.sql` | Enums, tables, triggers |
| `002_indexes_rls.sql` | Indexes, RLS policies |
| `003_seed_data.sql` | Projects, features, tech stack |
| `004_seed_roadmap.sql` | Milestones (Q1-Q4 2026) |
| `005_seed_deliverables.sql` | Milestone deliverables |

## Quick Start

### Option 1: Supabase Dashboard

1. Go to SQL Editor in Supabase Dashboard
2. Run each file in order (001 → 005)

### Option 2: Supabase CLI

```bash
# Link to your project
supabase link --project-ref <your-project-ref>

# Run migrations
supabase db push
```

### Option 3: psql

```bash
psql $DATABASE_URL -f db/001_schema.sql
psql $DATABASE_URL -f db/002_indexes_rls.sql
psql $DATABASE_URL -f db/003_seed_data.sql
psql $DATABASE_URL -f db/004_seed_roadmap.sql
psql $DATABASE_URL -f db/005_seed_deliverables.sql
```

## Schema Overview

```
projects
├── project_features (1:many)
├── project_tech_stack (1:many)
├── project_relations (many:many self-ref)
└── roadmap_milestones (1:many per year)
    └── milestone_deliverables (1:many)

feature_upvotes → feature_upvote_counts (trigger-maintained)
```

## Tables

### Core
- `projects` - Main project info
- `project_features` - Features per project
- `project_tech_stack` - Tech stack junction
- `project_relations` - Related projects

### Roadmap
- `roadmap_years` - Year configuration
- `roadmap_milestones` - Q1-Q4 targets
- `milestone_deliverables` - Per-milestone items

### Interaction
- `feature_upvotes` - User votes
- `feature_upvote_counts` - Cached counts

## Enums

- `project_status`: live, development
- `project_category`: ai-tools, productivity, creative, business, developer
- `tech_stack`: nextjs, react, typescript, etc.
- `quarter`: Q1, Q2, Q3, Q4

## RLS Policies

- **Public read** on all roadmap data
- **User-scoped** upvotes (auth or session-based)
- **Admin** operations via service role key
