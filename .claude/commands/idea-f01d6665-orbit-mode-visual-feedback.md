You are an expert software engineer. Execute the following requirement immediately. Do not ask questions, do not wait for confirmation. Read the requirement carefully and implement all changes to the codebase as specified.

REQUIREMENT TO EXECUTE NOW:

# Orbit Mode Visual Feedback

## Metadata
- **Category**: ui
- **Effort**: Low (1/3)
- **Impact**: Medium (2/3)
- **Scan Type**: delight_designer
- **Generated**: 12/3/2025, 6:37:38 PM

## Description
Add a subtle pulsing glow animation to the currently selected orbit mode in the OrbitModeSwitcher component. When users toggle between modes, include a 0.3s easing animation that highlights the selected mode with a soft radial gradient. This visual feedback makes mode selection feel more intentional and satisfying. Implement via CSS transitions on the active button state.

## Reasoning
This small visual cue transforms a functional toggle into a delightful interaction. Users will feel immediate confirmation of their selection, reducing uncertainty and increasing engagement with the orbit controls. The animation is lightweight and aligns with the portfolio's visual aesthetic.

## Context

**Note**: This section provides supporting architectural documentation and is NOT a hard requirement. Use it as guidance to understand existing code structure and maintain consistency.

### Context: Landing

**Description**: # Context: Interactive Portfolio Visualization System

## Overview

This context represents a modern, interactive portfolio application built with Next.js and React. It serves as a showcase for projects and skills through dynamic, visually engaging components. The system is designed for developers and creative professionals who want to present their work in an innovative way that goes beyond traditional static portfolios.

**Problem Solved:**
- Provides an engaging, interactive user experience for portfolio viewing
- Allows seamless switching between different visualization modes (Nebula Orbit and Neural Network concepts)
- Delivers a modern, polished interface with smooth animations and responsive design
- Centralizes project data management for easy updates and maintenance

**Target Users:**
- Portfolio owners (developers, designers)
- Visitors exploring projects and skills
- Recruiters and potential collaborators

## Architecture

### Design Patterns

1. **Component-Based Architecture**: React functional components with TypeScript for type safety
2. **State Management**: React hooks (useState) for managing visualization modes and UI state
3. **Separation of Concerns**: 
   - UI components (buttons, switchers) isolated from business logic
   - Concept components (visualizations) separate from layout
   - Data layer (projects.ts) independent from presentation
4. **Composition Pattern**: Small, reusable UI components combined to build complex interfaces

### Key Components

**Layout & Page Structure:**
- `layout.tsx`: Root layout wrapper providing global structure and metadata
- `page.tsx`: Home page orchestrating main content and component integration
- `globals.css`: Global styling, theming, and animation definitions

**Visualization Concepts:**
- `NebulaOrbit.tsx`: Orbital visualization concept with animated celestial bodies
- `NeuralNetwork.tsx`: Network graph visualization concept with interconnected nodes

**UI Controls:**
- `ConceptSwitcher.tsx`: Toggle between different visualization modes (Nebula/Neural)
- `OrbitModeSwitcher.tsx`: Control orbit-specific parameters and modes
- `SocialLinks.tsx`: Navigation to external social profiles and contact

**Data Layer:**
- `projects.ts`: Centralized project data store with metadata and descriptions

### Component Interaction Flow

```
page.tsx (Main orchestrator)
├── Manages visualization state
├── Renders ConceptSwitcher (mode selection)
├── Renders OrbitModeSwitcher (orbit controls)
├── Conditionally renders:
│   ├── NebulaOrbit.tsx (when orbit mode active)
│   └── NeuralNetwork.tsx (when neural mode active)
└── Renders SocialLinks (footer navigation)

Data Flow:
projects.ts → page.tsx → Visualization components
```

## File Structure

### Core Files

#### `src/app/globals.css`
- **Purpose**: Global stylesheet defining theme, animations, and base styles
- **Contains**: CSS variables, keyframe animations, responsive design rules
- **Scope**: Applied to entire application

#### `src/app/layout.tsx`
- **Purpose**: Root layout component for Next.js app
- **Exports**: RootLayout component
- **Responsibilities**: 
  - HTML document structure
  - Metadata and SEO configuration
  - Font imports and global providers
  - Children rendering

#### `src/app/page.tsx`
- **Purpose**: Home page component (main entry point)
- **Key Features**:
  - State management for visualization mode selection
  - Conditional rendering of concept components
  - Integration of all UI controls
  - Responsive layout coordination
- **Exports**: default Page component

### Visualization Components

#### `src/components/concepts/NebulaOrbit.tsx`
- **Purpose**: Orbital celestial visualization
- **Features**: Animated orbits, particle effects, interactive elements
- **Type**: Visual concept component
- **Props**: Configuration for orbit parameters and styling

#### `src/components/concepts/NeuralNetwork.tsx`
- **Purpose**: Network graph visualization
- **Features**: Node rendering, connection lines, interactive nodes
- **Type**: Visual concept component
- **Props**: Network configuration and node data

### UI Control Components

#### `src/components/ui/ConceptSwitcher.tsx`
- **Purpose**: Toggle between visualization concepts
- **Props**: Current mode state, onChange handler
- **Responsibility**: User interaction for mode selection
- **Output**: Binary choice interface (Nebula/Neural)

#### `src/components/ui/OrbitModeSwitcher.tsx`
- **Purpose**: Control orbit-specific parameters
- **Props**: Orbit configuration state, handlers
- **Responsibility**: Fine-tune orbit visualization settings
- **Output**: Control interface for orbit adjustments

#### `src/components/ui/SocialLinks.tsx`
- **Purpose**: Display social media and contact links
- **Props**: Link configuration (URLs, labels)
- **Responsibility**: External navigation and contact information
- **Output**: Styled social media link group

### Data Layer

#### `src/data/projects.ts`
- **Purpose**: Single source of truth for project information
- **Structure**: Exported array or object of project definitions
- **Content**: Project titles, descriptions, links, tags, metadata
- **Usage**: Consumed by visualization components to display projects
- **Maintainability**: Centralized update point for portfolio content

## File Relationships

```
Entry Point: layout.tsx
    ↓
page.tsx (orchestrator)
    ├→ ConceptSwitcher.tsx
    ├→ OrbitModeSwitcher.tsx
    ├→ SocialLinks.tsx
    ├→ NebulaOrbit.tsx (conditional)
    │   └→ uses projects.ts data
    └→ NeuralNetwork.tsx (conditional)
        └→ uses projects.ts data

Styling: globals.css (applied globally)
```

## Key Features

- **Interactive Visualization Switching**: Seamless toggle between different visual concepts
- **Responsive Design**: Adapts to different screen sizes
- **Animated Components**: Smooth transitions and animations using CSS
- **Centralized Data Management**: Easy project updates through single data file
- **Type-Safe**: TypeScript throughout for reliability
- **Modular Architecture**: Each component has single responsibility
- **Social Integration**: Quick access to external profiles and contact",
  "fileStructure": "src/
├── app/
│   ├── globals.css                 (Global styles & animations)
│   ├── layout.tsx                  (Root layout wrapper)
│   └── page.tsx                    (Home page - main orchestrator)
├── components/
│   ├── concepts/
│   │   ├── NebulaOrbit.tsx         (Orbital visualization)
│   │   └── NeuralNetwork.tsx       (Network graph visualization)
│   └── ui/
│       ├── ConceptSwitcher.tsx     (Mode toggle)
│       ├── OrbitModeSwitcher.tsx   (Orbit controls)
│       └── SocialLinks.tsx         (Social navigation)
└── data/
    └── projects.ts                 (Project data store)"
}
**Related Files**:
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/components/concepts/NebulaOrbit.tsx`
- `src/components/concepts/NeuralNetwork.tsx`
- `src/components/ui/ConceptSwitcher.tsx`
- `src/components/ui/OrbitModeSwitcher.tsx`
- `src/components/ui/SocialLinks.tsx`
- `src/data/projects.ts`

**Post-Implementation**: After completing this requirement, evaluate if the context description or file paths need updates. Use the appropriate API/DB query to update the context if architectural changes were made.

## Recommended Skills

- **compact-ui-design**: Use `.claude/skills/compact-ui-design.md` for high-quality UI design references and patterns

## Notes

This requirement was generated from an AI-evaluated project idea. No specific goal is associated with this idea.

## Implementation Guidelines

**Steps**:
1. Analyze the requirement thoroughly
2. Identify all files that need to be modified or created
3. Implement all changes specified in the requirement
4. Follow implementation steps precisely
5. Run any tests if specified
6. Ensure all changes are complete before finishing

## File Structure (Next.js/React Projects)

**Feature-Specific Files** (use `app/features/<feature>` structure):
- `app/features/<feature>/components/` - Feature-specific components and UI
- `app/features/<feature>/lib/` - Feature-specific functions, utilities, helpers
- `app/features/<feature>/` - Main wrapper, index, or page file

**Reusable UI Components** (use `app/components/ui` structure):
- `app/components/ui/` - Shared, reusable UI elements across multiple features

## Test Selectors

**CRITICAL**: Add `data-testid` attributes to ALL interactive UI components for automated testing.

**Guidelines**:
- Add to all clickable elements (buttons, links, icons)
- Use descriptive kebab-case: `data-testid="submit-form-btn"`
- Include component context: `data-testid="goal-delete-btn"`, `data-testid="project-settings-modal"`
- Add to form inputs: `data-testid="email-input"`
- Add to list items: `data-testid="task-item-123"`

**Example**:
```tsx
<button onClick={handleSubmit} data-testid="create-goal-btn">
  Create Goal
</button>

<input
  type="text"
  value={title}
  onChange={handleChange}
  data-testid="goal-title-input"
/>
```

## Theming and Styling

**Before creating new UI components**:
1. Examine existing components in the project
2. Match the color scheme, spacing, and visual patterns
3. Use consistent className patterns (Tailwind CSS)
4. Follow the app's design language (glassmorphism, gradients, shadows, etc.)
5. Support dark mode if the app uses it

## Documentation Policy

**CRITICAL RULE**: Do NOT create separate documentation files (.md, README.md, docs/) for routine implementations.

**Only create documentation when**:
- Implementing a NEW major feature or module (not refactorings)
- Adding a NEW API or public interface
- Creating NEW architectural patterns
- The requirement explicitly asks for documentation

**Do NOT create documentation for**:
- Bug fixes
- Refactorings
- Small adjustments
- UI changes
- Database schema changes
- Performance improvements
- Code quality improvements

**For all implementations**: Create an implementation log entry (see next section) - this is your primary documentation.

## Implementation Logging

After completing the implementation, log your work via a simple API call.

**DO NOT**:
- ❌ Create separate script files for logging
- ❌ Create SQL scripts or use sqlite3
- ❌ Create documentation files (.md, README.md)

**DO**: Make ONE API call to log your implementation:

```bash
curl -X POST "http://localhost:3000/api/implementation-log" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "4b59804e-5a81-462f-85de-318ec55082ea",
    "contextId": "628d3df8-6300-48ec-b241-ca5772524b22",
    "requirementName": "<requirement-filename-without-.md>",
    "title": "<2-6 word summary>",
    "overview": "<1-2 paragraphs describing implementation>",
    "overviewBullets": "<bullet1>\n<bullet2>\n<bullet3>"
  }'
```

**Field Guidelines**:
- `requirementName`: Requirement filename WITHOUT .md extension
- `title`: 2-6 words (e.g., "User Authentication System")
- `overview`: 1-2 paragraphs describing what was done
- `overviewBullets`: 3-5 key points separated by \n

**Example**:
```bash
curl -X POST "http://localhost:3000/api/implementation-log" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "proj-123",
    "requirementName": "implement-dark-mode",
    "title": "Dark Mode Implementation",
    "overview": "Implemented global dark mode toggle with theme persistence.",
    "overviewBullets": "Created ThemeProvider\nUpdated components\nAdded toggle in settings"
  }'
```

**If the API call fails**: Report the error and continue - logging failures are non-blocking.

## Screenshot Capture (Context-Related Only)

**Workflow**:

### Step 1: Check if Test Scenario Exists

```bash
curl -X POST "http://localhost:3000/api/tester/screenshot" \
  -H "Content-Type: application/json" \
  -d '{"contextId":"628d3df8-6300-48ec-b241-ca5772524b22","scanOnly":true}'
```

**If `hasScenario: false`**: Skip all remaining screenshot steps. Set `screenshot: null` in log.

### Step 2: Start Dev Server (ONLY if scenario exists)

Start your development server manually (e.g., `npm run dev`)

### Step 3: Capture Screenshot

```bash
curl -X POST "http://localhost:3000/api/tester/screenshot" \
  -H "Content-Type: application/json" \
  -d '{"contextId":"628d3df8-6300-48ec-b241-ca5772524b22"}'
```

### Step 4: Stop Server (CRITICAL)

Stop your development server

### Step 5: Update Log with Screenshot Path

Use the `screenshotPath` from API response in your log creation:

```typescript
screenshot: screenshotPath || null
```

**Error Handling**:
- No scenario → `screenshot: null`
- Server fails (unrelated to your code) → `screenshot: null`
- Server fails (your bugs) → Fix bugs, retry, then screenshot
- Screenshot API fails → `screenshot: null`
- **Always stop the server** to free the port for next task

## Final Checklist

Before finishing:
- [ ] All code changes implemented
- [ ] Test IDs added to interactive components
- [ ] File structure follows guidelines
- [ ] UI components match existing theme
- [ ] Implementation log entry created
- [ ] Screenshot captured (if test scenario exists)
- [ ] NO separate documentation files created (unless new major feature)

Begin implementation now.