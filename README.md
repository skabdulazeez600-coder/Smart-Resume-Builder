# Smart Resume Builder

A full-stack resume builder using HTML, CSS, JavaScript, Node.js, Express.js and Supabase PostgreSQL.

## Project Structure

```text
Smart-Resume-Builder/
├── frontend/
├── backend/
├── database/
└── README.md
```

## Features

- Register and login
- JWT authentication
- bcrypt password hashing
- Resume creation
- Resume editing
- Resume deletion
- Supabase PostgreSQL storage
- Detailed resume form
- Education
- Skills
- Experience
- Projects
- Certifications
- Achievements
- Workshops
- Languages
- Hobbies
- Volunteer experience
- Publications
- References
- Live preview
- Print / Save as PDF
- Resume templates and theme selection

## Setup

### 1. Open backend

```bash
cd backend
npm install
```

### 2. Create environment file

Copy `.env.example` to `.env`.

Add your Supabase Project URL, Supabase secret key and JWT secret.

### 3. Create database

Open Supabase SQL Editor and run:

```text
database/schema.sql
```

### 4. Start backend

```bash
npm start
```

The application will run at:

```text
http://localhost:5000
```

## API

```text
GET    /api/health
POST   /api/register
POST   /api/login

GET    /api/resumes
GET    /api/resumes/:id
POST   /api/resumes
PUT    /api/resumes/:id
DELETE /api/resumes/:id
```

## Developer Links

Replace these after creating your profiles and repository:

```text
LinkedIn: YOUR_LINKEDIN_PROFILE
GitHub: YOUR_GITHUB_PROFILE
Project Repository: YOUR_PROJECT_GITHUB_LINK
Live Demo: YOUR_DEPLOYED_PROJECT_LINK
```

## Important

Never commit `backend/.env` or your Supabase secret key to GitHub.
