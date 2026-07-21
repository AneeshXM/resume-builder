# Resume Builder - AI-Powered Professional Resume Creator

## Concept & Vision

A sophisticated, professional resume builder that empowers job seekers to create ATS-optimized resumes with confidence. The application feels like a premium productivity tool—clean, focused, and efficient—while incorporating subtle AI assistance that enhances without overwhelming. The experience is calm and confidence-inspiring, transforming the stressful resume-writing process into an organized, guided journey.

## Design Language

### Aesthetic Direction
**Modern Professional** — Clean lines, generous whitespace, subtle depth through shadows, and a refined color palette that conveys trust and competence. Inspired by Notion's clarity meets Linear's polish.

### Color Palette
```css
/* Light Mode */
--bg-primary: #FAFBFC;
--bg-secondary: #FFFFFF;
--bg-tertiary: #F4F5F7;
--text-primary: #1A1D21;
--text-secondary: #5E6C84;
--text-muted: #8993A4;
--accent-primary: #0052CC;
--accent-hover: #0065FF;
--accent-light: #DEEBFF;
--success: #36B37E;
--warning: #FF991F;
--error: #FF5630;
--border: #DFE1E6;
--shadow: rgba(9, 30, 66, 0.08);

/* Dark Mode */
--bg-primary-dark: #0D1117;
--bg-secondary-dark: #161B22;
--bg-tertiary-dark: #21262D;
--text-primary-dark: #F0F6FC;
--text-secondary-dark: #8B949E;
--text-muted-dark: #6E7681;
--accent-primary-dark: #58A6FF;
--accent-hover-dark: #79C0FF;
--accent-light-dark: #1F3A5F;
--success-dark: #3FB950;
--warning-dark: #D29922;
--error-dark: #F85149;
--border-dark: #30363D;
```

### Typography
- **Headings**: Inter (600, 700 weights) — Modern, highly readable sans-serif
- **Body**: Inter (400, 500 weights) — Excellent screen readability
- **Monospace**: JetBrains Mono — For technical sections/code snippets
- **Scale**: 12px, 14px, 16px, 18px, 24px, 32px, 48px

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Border radius: 4px (inputs), 8px (cards), 12px (modals), 16px (large containers)
- Max content width: 1200px
- Sidebar width: 280px

### Motion Philosophy
- **Transitions**: 150ms ease-out for micro-interactions, 250ms ease-in-out for state changes
- **Drag feedback**: Subtle scale (1.02) and shadow elevation during drag
- **Save indicator**: Smooth pulse animation when autosaving
- **Page transitions**: Fade + slight upward translate (8px)
- **Focus states**: Soft glow using box-shadow with accent color

### Visual Assets
- **Icons**: Lucide React — consistent 24px stroke width 1.5
- **Illustrations**: Simple geometric shapes for empty states
- **Templates**: Professional, clean designs with clear visual hierarchy

## Layout & Structure

### Application Shell
```
┌─────────────────────────────────────────────────────────────────┐
│  Header: Logo | Navigation | Theme Toggle | User Menu          │
├────────────────┬────────────────────────────────────────────────┤
│                │                                                │
│   Sidebar      │              Main Content Area                 │
│   - Templates  │                                                │
│   - Sections   │   ┌────────────────┬─────────────────────┐    │
│   - Actions    │   │                │                     │    │
│                │   │   Editor Pane  │   Live Preview Pane  │    │
│                │   │                │                     │    │
│                │   │                │                     │    │
│                │   └────────────────┴─────────────────────┘    │
│                │                                                │
├────────────────┴────────────────────────────────────────────────┤
│  Footer: Autosave Status | Help | Keyboard Shortcuts            │
└─────────────────────────────────────────────────────────────────┘
```

### Page Structure
1. **Dashboard** (`/`) — Resume list, quick actions, recent activity
2. **Editor** (`/editor/:id`) — Full-featured resume editing experience
3. **Templates** (`/templates`) — Browse and preview template gallery
4. **Auth Pages** — Login, Register, Forgot Password
5. **Settings** (`/settings`) — Account, preferences, export data

### Responsive Strategy
- **Desktop (1200px+)**: Full sidebar + dual-pane editor/preview
- **Tablet (768-1199px)**: Collapsible sidebar, tabbed editor/preview
- **Mobile (< 768px)**: Full-screen editor with bottom sheet preview

## Features & Interactions

### Authentication
- **Register**: Email, password (min 8 chars, 1 uppercase, 1 number), name
- **Login**: Email/password with "Remember me" option
- **JWT tokens**: Access token (15min) + refresh token (7 days)
- **Password reset**: Email-based secure reset flow
- **Session management**: Auto-logout after 30 days inactivity

### Resume Management
- **Create**: "New Resume" button → Template selection modal → Blank or start from template
- **Duplicate**: Copy existing resume with "(Copy)" suffix
- **Delete**: Confirmation modal with 5-second undo toast
- **List view**: Grid or list toggle, sort by name/date/modified

### Section Management
Sections can be reordered via drag-and-drop. Each section has:
- **Header**: Icon, title, visibility toggle, collapse toggle
- **Content**: Dynamic fields based on section type
- **Footer**: "Add item" button (for multi-item sections), AI suggestions toggle

**Available Sections:**
1. **Personal Info**: Name, title, email, phone, location, LinkedIn, GitHub, website, summary (rich text)
2. **Experience**: Company, title, dates (start/end), location, description (bullet points), achievements
3. **Education**: Institution, degree, field, dates, GPA (optional), honors, relevant coursework
4. **Skills**: Skill categories with proficiency levels (Beginner/Intermediate/Advanced/Expert)
5. **Projects**: Name, description, technologies, link, dates, highlights
6. **Certifications**: Name, issuer, date, expiration, credential ID, URL
7. **Awards**: Name, issuer, date, description
8. **Languages**: Language, proficiency (Native/Fluent/Advanced/Intermediate/Basic)

### Drag-and-Drop Reordering
- Visual drag handle on left side of each section
- Drag preview shows section at 95% opacity with elevation shadow
- Drop zones highlight with accent color border
- Smooth reorder animation (250ms)
- Order persists to storage immediately

### Autosave
- Debounced save: 2 seconds after last change
- Visual indicator: "Saving..." → "Saved ✓" → fade out
- Conflict resolution: Last-write-wins with timestamp
- Offline queue: Changes queued and synced when online

### AI Suggestions
- **Toggle**: Enable/disable AI suggestions per section
- **Trigger**: Click "Get Suggestions" button or auto-trigger on section focus
- **Types**:
  - Content improvements (grammar, clarity, impact)
  - ATS optimization (keywords, quantifiable metrics)
  - Missing sections suggestion
  - Template formatting advice
- **UI**: Subtle banner above section with suggestion, "Apply" / "Dismiss" buttons
- **Rate limiting**: 10 suggestions per user per day (mock implementation)

### Template System
Five ATS-friendly templates:

1. **Classic** — Traditional layout, serif headings, generous margins
   - Best for: Conservative industries, senior positions
   
2. **Modern** — Clean sans-serif, accent color sidebar, strong hierarchy
   - Best for: Tech, creative, startups
   
3. **Minimal** — Maximum whitespace, no borders, subtle typography
   - Best for: Design, writing, academia
   
4. **Executive** — Two-column, prominent contact, premium feel
   - Best for: C-level, directors, management
   
5. **Tech** — Skills-focused, code-style sections, GitHub integration visual
   - Best for: Software engineers, developers

### PDF Export
- **Library**: html2pdf.js for client-side generation
- **Options**: Page size (A4, Letter), margins, scale
- **Preview**: Exact WYSIWYG preview before download
- **Quality**: 300 DPI, optimized images, embedded fonts

### Dark/Light Mode
- Toggle in header with smooth transition (200ms)
- Persists to user preferences
- System preference detection on first load
- All components fully themed

## Component Inventory

### Button
- **Variants**: Primary (filled accent), Secondary (outlined), Ghost (text only), Danger (red)
- **Sizes**: Small (28px), Medium (36px), Large (44px)
- **States**: Default, Hover (slight lift + darker), Active (pressed), Disabled (50% opacity), Loading (spinner)

### Input
- **Types**: Text, Email, Password (with visibility toggle), Textarea
- **States**: Default, Focus (accent border + glow), Error (red border + message), Disabled
- **Features**: Label, placeholder, helper text, character count for textarea

### Select
- Custom dropdown with search (for long lists like countries)
- Multi-select variant for skills/technologies
- States same as Input

### Card
- **Variants**: Default (border), Elevated (shadow), Interactive (hover lift)
- Padding: 16px (compact), 24px (default)
- Border radius: 8px

### Modal
- Centered overlay with backdrop blur
- Sizes: Small (400px), Medium (560px), Large (720px)
- Close: X button, Escape key, backdrop click
- Entrance: Fade + scale from 95%

### Toast/Notification
- Position: Bottom-right
- Variants: Info, Success, Warning, Error
- Auto-dismiss: 5 seconds (configurable)
- Action button support

### Section Card (Editor)
- Header: Drag handle, icon, title, visibility toggle, collapse chevron
- Collapsed state: Only header visible
- Hover: Subtle background change, action buttons appear
- Drag state: Elevated, slight rotation, reduced opacity

### Template Card
- Preview thumbnail (16:9 aspect ratio)
- Title and description below
- Hover: Scale 1.02, shadow increase
- Selected: Accent border

### Empty State
- Centered illustration (geometric shapes)
- Heading + description text
- Primary action button

### Loading States
- Skeleton: Pulsing gray rectangles matching content shape
- Spinner: Accent color, centered
- Progress: Linear bar for multi-step operations

## Technical Approach

### Frontend Stack
- **Framework**: React 18 with Vite
- **State Management**: React Context + useReducer for global state
- **Styling**: CSS Modules with CSS custom properties
- **Drag-and-Drop**: @dnd-kit/core (modern, accessible)
- **PDF Generation**: html2pdf.js
- **Rich Text**: React Quill for summary/description fields
- **Icons**: Lucide React
- **HTTP Client**: Axios with interceptors

### Backend Stack
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: SQLite with better-sqlite3 (simple, file-based)
- **Authentication**: JWT (jsonwebtoken) + bcrypt
- **Validation**: express-validator
- **CORS**: cors middleware

### API Design

**Base URL**: `/api/v1`

**Authentication:**
```
POST   /auth/register     { email, password, name }
POST   /auth/login        { email, password }
POST   /auth/logout       { }
POST   /auth/refresh      { refreshToken }
POST   /auth/forgot       { email }
POST   /auth/reset        { token, password }
GET    /auth/me           → User profile
```

**Resumes:**
```
GET    /resumes                     → List user's resumes
POST   /resumes                     → Create new resume
GET    /resumes/:id                 → Get resume details
PUT    /resumes/:id                 → Update resume
DELETE /resumes/:id                 → Delete resume
POST   /resumes/:id/duplicate       → Duplicate resume
```

**Resume Schema:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "title": "string",
  "template": "classic|modern|minimal|executive|tech",
  "sections": {
    "personal": { ... },
    "experience": [ ... ],
    "education": [ ... ],
    "skills": [ ... ],
    "projects": [ ... ],
    "certifications": [ ... ],
    "awards": [ ... ],
    "languages": [ ... ]
  },
  "sectionOrder": ["personal", "experience", ...],
  "settings": {
    "theme": "light|dark|system",
    "fontSize": "small|medium|large"
  },
  "createdAt": "ISO8601",
  "updatedAt": "ISO8601"
}
```

**AI Suggestions (Mock):**
```
POST   /ai/suggest    { section, content }  → { suggestions: [...] }
```

### Data Model

**Users Table:**
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

**Resumes Table:**
```sql
CREATE TABLE resumes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  template TEXT NOT NULL DEFAULT 'classic',
  data TEXT NOT NULL,  -- JSON blob for simplicity
  section_order TEXT NOT NULL,  -- JSON array
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

**Sessions Table:**
```sql
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  refresh_token TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
```

### Security Implementation
- Passwords hashed with bcrypt (12 rounds)
- JWT tokens with short expiry, refresh rotation
- HTTP-only cookies for refresh tokens
- Input validation on all endpoints
- SQL injection prevention via parameterized queries
- XSS prevention via React's default escaping
- CORS restricted to frontend origin

### File Structure
```
/resume-builder
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/        # API calls
│   │   ├── utils/          # Helper functions
│   │   ├── styles/         # Global styles & variables
│   │   ├── templates/       # Resume template components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── vite.config.js
├── server/                 # Express backend
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, validation
│   ├── controllers/        # Request handlers
│   ├── db/                 # Database setup & migrations
│   ├── utils/              # Helpers
│   └── index.js
├── package.json
└── README.md
```
