# AI Interview System

AI Interview System is a full-stack interview preparation platform that helps candidates practice interviews, improve resumes, take quizzes, and track their progress. It includes student and administrator experiences with role-based access.

## Features

- Account registration and login
- Student and administrator roles
- Resume analysis for PDF or text-based resumes
- AI-assisted mock interview sessions
- Technical quiz modules
- Interview and quiz history
- Progress and performance dashboards
- Admin statistics, user management, quiz management, and reports
- MongoDB support with a local JSON database fallback

## Tech Stack

### Frontend

- React 19
- React Router
- Vite
- Tailwind CSS
- Axios
- Framer Motion
- Chart.js
- Lucide React

### Backend

- Node.js
- Express
- MongoDB and Mongoose
- Local JSON database fallback
- JSON Web Tokens
- bcryptjs
- Multer
- PDF parsing and OCR support
- Groq, Gemini, or OpenAI integrations

## Project Structure

```text
.
├── backend/
│   ├── controllers/
│   ├── data/
│   ├── database/
│   ├── middleware/
│   ├── services/
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── public/
    └── src/
        ├── components/
        ├── pages/
        └── utils/
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB, either local or hosted, optional
- At least one supported AI provider API key, optional

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/sathnindujayakody6-spec/Ai_Interview_System.git
cd Ai_Interview_System
```

### 2. Configure the backend

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env` and provide your own values:

```env
JWT_SECRET=replace-with-a-long-random-secret
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
GROQ_API_KEY=replace-with-your-groq-api-key
GEMINI_API_KEY=
OPENAI_API_KEY=
PORT=5000
```

Do not commit `.env` or any API credentials.

If `MONGODB_URI` is omitted or the database connection fails, the backend uses local JSON storage in `backend/data`.

### 3. Start the backend

```bash
cd backend
npm run dev
```

The API runs at `http://localhost:5000`.

### 4. Configure and start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend is available at the URL printed by Vite, normally `http://localhost:5173`.

## Default Admin Account

The backend seeds a default administrator when no administrator exists:

- Email: `admin@interviewprep.com`
- Password: `admin123`

Change this password or remove the seeded credential before deploying publicly.

## Available Commands

### Backend

```bash
npm start
npm run dev
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Authentication Flow

Unauthenticated visitors can open the Home page and choose Login or Register.

- `/` — public Home page
- `/login` — login page
- `/register` — registration page
- `/dashboard` — protected student dashboard
- `/admin` — protected administrator page

Logging out clears the stored token and user details, then redirects to the Home page.

## API

The backend exposes REST endpoints under `/api`, including:

- `/api/auth/*` — registration, login, profile, and password reset
- `/api/resume/*` — resume analysis and history
- `/api/interview/*` — mock interview sessions and history
- `/api/quiz/*` — quiz sets, sessions, submission, and history
- `/api/career/*` — career recommendations
- `/api/admin/*` — administrator statistics and reports

## Deployment Notes

- Keep `.env` excluded from version control.
- Use a strong, unique `JWT_SECRET` in production.
- Rotate credentials that have previously been exposed.
- Configure MongoDB network access for the deployment environment.
- Set the frontend API base URL to the deployed backend when not running locally.
- Run `npm run build` in `frontend` before deploying the production frontend.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Open a pull request with a clear description.

## License

License information should be added before this project is distributed publicly.
