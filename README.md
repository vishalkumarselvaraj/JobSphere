<div align="center">

# 💼 JobSphere

### Smart Full-Stack Job Portal with Resume Matching and Application Tracking

Job seekers search in plain words, see how well their resume matches every job, prepare for interviews and track each application. Employers post jobs, manage applicants on a Kanban board and watch analytics.

**Developed by Vishal Kumar S.**

![Java](https://img.shields.io/badge/Java-17+-orange?style=for-the-badge&logo=java)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4-6DB33F?style=for-the-badge&logo=spring)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-GridFS-47A248?style=for-the-badge&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)

</div>

---

## ✨ Features

### 🔐 Accounts & roles
- Register / log in as **Job Seeker** or **Employer** (JWT authentication, BCrypt password hashing).
- Role-based access: only employers post jobs and manage applicants; only seekers apply.
- Demo accounts are created automatically: `employer@jobsphere.dev` and `seeker@jobsphere.dev` (password `password123`).

### 🎯 Smart matching (unique)
- **Resume upload (PDF)** stored in MongoDB GridFS.
- **Automatic skill extraction** - the resume is read in the browser (pdf.js) and ~60 known skills are detected.
- **Match score** on every job card and job page (e.g. *67% match - you have 4 of 6 skills*).
- **Skill-gap learning roadmap** - missing skills with links to free official tutorials.
- **Sort by best match** for logged-in seekers.

### 🔎 Search
- **Natural-language search**: `react jobs in chennai 2 years`, `python above 7 lpa`, `fresher java internship`, `devops 3+ years` - the app shows what it understood (city, experience, salary, job type, keywords).
- Filters: location, job type, experience range, minimum salary, fresher-friendly.
- Sort: newest, highest salary, experience, most viewed, best match.
- **Map view** of jobs by city (Leaflet + OpenStreetMap).

### 📝 Applications
- Apply with a cover note; resume and match score are attached automatically.
- **Application tracker** for seekers: Applied → Shortlisted → Interview → Selected / Rejected, with a progress line; withdraw option.
- **Kanban board** for employers - drag applicants between columns (or use the dropdown); open resumes.
- **Email notifications** (optional SMTP): employer on new application, candidate on every status change.

### 📊 Insights
- **Employer analytics**: jobs posted, total views, applications, apply rate, most-viewed jobs, hiring pipeline.
- **Salary insights**: average salary by city, by experience and by role; most in-demand skills.
- View counter on every job.

### 🧑‍🎓 Extras
- **Fresher Zone** - internships and 0-1 year jobs with tips.
- **Mock interview questions** for each job's tech stack + HR questions.
- **Save / bookmark jobs** and **recently viewed** jobs.
- **Share** on WhatsApp / LinkedIn or copy link.
- **Dark mode** and **Tamil / English** language toggle.
- Fully responsive; **demo mode** runs every feature in the browser with no backend.

---

## 🛠️ Technologies

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 6, Tailwind CSS 4, React Router 7, Axios, Lucide icons |
| Frontend libraries | pdf.js (resume reading), Leaflet / react-leaflet (map) |
| Backend | Java 17+, Spring Boot 3.4, Spring Web, Spring Data MongoDB, Spring Mail |
| Security | JWT (HS256), BCrypt (spring-security-crypto) |
| Database | MongoDB (Atlas or local), GridFS for resume files |
| API docs | Swagger / OpenAPI (springdoc) |
| Deploy | Render (backend, Docker), Vercel (frontend), MongoDB Atlas |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U[Browser] --> F[React + Vite<br/>Vercel]
    F -- REST + JWT --> B[Spring Boot API<br/>Render]
    B --> M[(MongoDB Atlas<br/>jobs · users · applications · GridFS)]
    B -. optional .-> S[SMTP email]
```

---

## 📂 Project Structure

```text
JobSphere/
├── Backend/
│   └── src/main/java/com/jobsphere/joblisting/
│       ├── controller/   PostController, AuthController, ApplicationController,
│       │                 ResumeController, StatsController
│       ├── model/        Post, User, Role, Application, ApplicationStatus
│       ├── repository/   Post/User/Application repositories, SearchRepositoryImpl
│       ├── security/     JwtService, AuthInterceptor, CurrentUser, AuthUser
│       ├── service/      NotificationService (email)
│       └── config/       CorsConfig, WebConfig, DataSeeder
├── Frontend/
│   └── src/
│       ├── pages/        Home, Feed, JobDetails, Auth, Profile, MyApplications, Saved,
│       │                 Fresher, Insights, EmployerDashboard, Applicants, Create, Edit
│       ├── components/   Navbar, JobCard, JobForm, ApplyModal, JobsMap, BarList, ...
│       ├── lib/          skills (matching), jobs (smart search), i18n, auth, prefs, ...
│       └── services/     api.js (real API), mockBackend.js (demo mode)
├── render.yaml · docker-compose.yml
└── SETUP_GUIDE_TAMIL.md
```

---

## ⚙️ Run Locally

**Prerequisites:** Java JDK 17+, Node.js 20+, MongoDB (local Community Server or Atlas), Git.

### 1. Backend
```powershell
cd Backend
# optional - default is mongodb://localhost:27017/jobsphere
$env:MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/jobsphere"
.\mvnw.cmd spring-boot:run          # macOS/Linux: ./mvnw spring-boot:run
```
API: http://localhost:8080 · Swagger: http://localhost:8080/swagger-ui/index.html

### 2. Frontend
```bash
cd Frontend
npm install
npm run dev
```
Open http://localhost:5173 and log in with a demo account.
Set `VITE_DEMO_MODE=true` in `Frontend/.env` to run the frontend alone.

### Backend environment variables

| Variable | Default | Purpose |
|---|---|---|
| `MONGODB_URI` | `mongodb://localhost:27017/jobsphere` | MongoDB connection string |
| `MONGODB_DATABASE` | `jobsphere` | Database name |
| `JWT_SECRET` | dev value | **Set a long random value in production** (32+ chars) |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,...` | Frontend URLs, comma separated (`https://*.vercel.app` allowed) |
| `FRONTEND_URL` | `http://localhost:5173` | Used for links in emails |
| `SEED_DATA` | `true` | Create demo accounts + sample jobs |
| `SPRING_MAIL_HOST`, `SPRING_MAIL_PORT`, `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD` | not set | Optional SMTP for emails (Gmail: `smtp.gmail.com`, `587`, app password) |
| `PORT` | `8080` | Set automatically by Render |

---

## 🚀 Deploy (free)

1. **MongoDB Atlas** – free M0 cluster, database user, Network Access `0.0.0.0/0`, copy the connection string.
2. **Render** – New → Blueprint → select this repo (`render.yaml`). Fill `MONGODB_URI`, `CORS_ALLOWED_ORIGINS`, `FRONTEND_URL`. `JWT_SECRET` is generated automatically.
3. **Vercel** – import the repo, **Root Directory `Frontend`**, env `VITE_API_URL=<Render URL>`, `VITE_DEMO_MODE=false`.
4. Put the Vercel URL in Render's `CORS_ALLOWED_ORIGINS` and `FRONTEND_URL`.

---

## 📚 REST API

| Method | Endpoint | Who | Description |
|---|---|---|---|
| POST | `/auth/register` | public | Create account (`role`: `SEEKER` / `EMPLOYER`) |
| POST | `/auth/login` | public | Returns `{ token, user }` |
| GET / PUT | `/auth/me` | logged in | Profile; update name, company, skills |
| GET | `/allPosts` | public | All jobs |
| GET | `/post/{id}` | public | One job |
| POST | `/post/{id}/view` | public | Count a view |
| GET | `/posts/{text}` | public | Keyword search |
| GET | `/my/posts` | employer | My jobs |
| POST / PUT | `/post` | employer | Create / update my job |
| DELETE | `/post/{id}` | employer | Delete my job (+ its applications) |
| POST | `/resume` | seeker | Upload resume PDF (multipart `file`, max 2 MB) |
| GET | `/resume/{fileId}` | owner / employer who received it | Download resume |
| POST | `/applications` | seeker | Apply `{ jobId, coverNote, matchScore }` |
| GET | `/applications/me` | seeker | My applications |
| DELETE | `/applications/{id}` | seeker | Withdraw |
| GET | `/applications/employer?jobId=` | employer | Received applications |
| PUT | `/applications/{id}/status` | employer | `{ status }` - emails the candidate |
| GET | `/employer/stats` | employer | Views, applications, pipeline per job |

Send `Authorization: Bearer <token>` for protected endpoints.

---

## 💡 Future Enhancements
- Interview scheduling with calendar invites.
- AI-written job descriptions and resume feedback.
- Company profile pages with reviews.
- Real-time notifications (WebSocket).

---

## 👨‍💻 Developer

**Vishal Kumar S.** – B.Tech Information Technology

**Project:** JobSphere – Smart Full-Stack Job Portal

**Technologies:** React.js | Java | Spring Boot | MongoDB | Tailwind CSS
