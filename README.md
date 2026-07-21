# Resume Builder

An AI-powered professional resume builder application that helps job seekers create ATS-optimized resumes with confidence.

## Features

- **Multiple ATS-friendly Templates**: Choose from 5 professional templates (Classic, Modern, Minimal, Executive, Tech)
- **Comprehensive Section Management**: Personal info, experience, education, skills, projects, certifications, awards, and languages
- **Drag-and-Drop Reordering**: Easily reorder resume sections
- **Autosave**: Your work is automatically saved as you type
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Mode**: Toggle between themes for comfortable editing
- **AI Suggestions**: Get intelligent tips to improve your resume content
- **PDF Export**: Download your resume as a professional PDF
- **User Authentication**: Secure login and registration with JWT tokens

## Tech Stack

### Frontend
- React 18 with Vite
- React Router v6
- @dnd-kit for drag-and-drop
- Lucide React icons
- CSS Modules

### Backend
- Node.js with Express
- SQLite database (better-sqlite3)
- JWT authentication
- bcrypt password hashing

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resume-builder
```

2. Install dependencies:
```bash
npm run install:all
```

3. Start the development servers:
```bash
npm run dev
```

This will start:
- Frontend at http://localhost:5173
- Backend at http://localhost:3001

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
resume-builder/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API calls
│   │   ├── utils/          # Helper functions
│   │   ├── styles/         # Global styles
│   │   ├── templates/      # Resume template components
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                 # Express backend
│   ├── routes/             # API routes
│   ├── middleware/          # Auth, validation
│   ├── controllers/        # Request handlers
│   ├── db/                 # Database setup
│   ├── utils/              # Helpers
│   └── index.js
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- POST /api/v1/auth/register - Register a new user
- POST /api/v1/auth/login - Login
- POST /api/v1/auth/logout - Logout
- POST /api/v1/auth/refresh - Refresh access token
- GET /api/v1/auth/me - Get current user

### Resumes
- GET /api/v1/resumes - List user's resumes
- POST /api/v1/resumes - Create new resume
- GET /api/v1/resumes/:id - Get resume details
- PUT /api/v1/resumes/:id - Update resume
- DELETE /api/v1/resumes/:id - Delete resume
- POST /api/v1/resumes/:id/duplicate - Duplicate resume

### AI
- POST /api/v1/ai/suggest - Get AI suggestions for a section

## Security

- Passwords are hashed using bcrypt (12 rounds)
- JWT tokens with short expiry for access, refresh tokens stored in HTTP-only cookies
- Input validation on all endpoints
- SQL injection prevention via parameterized queries

## License

MIT
