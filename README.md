# Job Board

A full-stack job board application: employers can post jobs and view applicants; individuals can browse jobs, apply, and track their applications. JWT-based auth with cookies.

**Live demo:** [https://job-django-nextjs.vercel.app/](https://job-django-nextjs.vercel.app/)

---

## Technologies

### Backend
- **Python 3** – runtime
- **Django 6** – web framework
- **Django REST Framework** – API
- **Django REST Framework Simple JWT** – JWT auth (access/refresh)
- **django-cors-headers** – CORS for frontend
- **python-dotenv** – env vars from `.env`
- **SQLite** – default database (can be swapped for PostgreSQL etc.)

### Frontend
- **Next.js 16** (App Router) – React framework
- **React 19** – UI
- **TypeScript** – typing
- **Tailwind CSS 4** – styling
- **Zustand** – client state (auth, posts)
- **Axios** – API client
- **React Hook Form + Zod** – forms and validation
- **MUI (Material UI)** – some form components
- **cookies-next** – cookie-based JWT storage

---

## Project structure

```
job/
├── backend/                 # Django API
│   ├── core/               # Django project (settings, urls, wsgi)
│   ├── users/              # Users app (User model, register, login, logout, JWT)
│   ├── posts/              # Posts app (jobs, applications)
│   ├── manage.py
│   ├── requirements.txt
├── frontend/               # Next.js app
│   ├── app/                # App Router (routes, layout, pages)
│   │   ├── employer/       # Employer area (layout, jobs list, job detail)
│   │   │   └── jobs/
│   │   │       └── [id]/
│   │   ├── jobs/           # All jobs list + job detail
│   │   │   └── [id]/
│   │   ├── login/
│   │   ├── my-applications/
│   │   ├── profile/
│   │   ├── register/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/         # React components (Auth, Employer, Home, Jobs, Profile, shared, etc.)
│   ├── lib/                # Shared utils (apiError, theme, jobOptions, postDisplayUtils, etc.)
│   ├── services/           # API client (api, authService, postsService)
│   ├── store/              # Zustand stores (authStore, postsStore)
│   ├── public/
│   ├── middleware.ts
│   ├── next.config.ts
│   ├── package.json
│   └── .env.local          # Optional: NEXT_PUBLIC_API_URL
└── README.md
```

---

## Setup

### Prerequisites
- **Node.js** 18+ and **npm** (or yarn/pnpm)
- **Python** 3.10+ and **pip**

---

### Backend

1. **Go to backend and create a virtual environment**
   ```bash
   cd backend
   python3 -m venv venv
   ```

2. **Activate the virtual environment**
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```
   - Windows (PowerShell):
     ```bash
     .\venv\Scripts\Activate.ps1
     ```
   - Windows (cmd):
     ```bash
     .\venv\Scripts\activate.bat
     ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create and configure `.env`**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if needed (e.g. `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`). Defaults work for local dev.

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Start the server**
   ```bash
   python manage.py runserver
   ```
   API: **http://127.0.0.1:8000** (API base path: `http://127.0.0.1:8000/api`).

---

### Frontend

1. **Go to frontend and install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Optional: set API URL**
   Create `frontend/.env.local` if you use a different backend URL or port:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
   ```
   If unset, the app uses `http://127.0.0.1:8000/api` by default.

3. **Start the dev server**
   ```bash
   npm run dev
   ```
   App: **http://localhost:3000**.

---

## Running the full app

1. **Terminal 1 – backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate   # or Windows equivalent
   pip install -r requirements.txt
   cp .env.example .env
   python manage.py makemigrations
   python manage.py migrate
   python manage.py runserver
   ```

2. **Terminal 2 – frontend**
   ```bash
   cd frontend
   npm i
   npm run dev
   ```

3. Open **http://localhost:3000** in the browser. Register as **Employer** or **Individual**, then use the app.

---

## Environment variables

### Backend (`.env` in `backend/`)

| Variable | Description | Example |
|----------|-------------|---------|
| `SECRET_KEY` | Django secret key | (long random string) |
| `DEBUG` | Debug mode | `True` / `False` |
| `ALLOWED_HOSTS` | Comma-separated hosts | `localhost,127.0.0.1` |
| `DB_NAME` | SQLite file name | `db.sqlite3` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated CORS origins | `http://localhost:3000` |

Copy from `backend/.env.example` and adjust.

### Frontend (`.env.local` in `frontend/`)

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://127.0.0.1:8000/api` |

Optional; default is `http://127.0.0.1:8000/api`.

---

## Scripts

### Backend
- `python manage.py runserver` – run dev server
- `python manage.py migrate` – apply migrations
- `python manage.py createsuperuser` – create admin user

### Frontend
- `npm run dev` – dev server (Next.js)
- `npm run build` – production build
- `npm run start` – run production build
- `npm run lint` – run ESLint

---

## License

Private / use as needed.
