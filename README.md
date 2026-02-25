# 🎓 University Exam Processing System

A full-stack **University Management System (UMS)** for managing examinations, student grades, CGPA calculations, and academic transcripts — built with **React + Express + PostgreSQL**.

---

## 🚀 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, React Router, Axios |
| Backend    | Node.js, Express.js                 |
| Database   | PostgreSQL 18                       |
| Styling    | Vanilla CSS (Glassmorphism + Dark/Light theme) |

---

## ✨ Features

### 📊 Dashboard
- Live stats: Total students, Average CGPA, Passing rate, Active courses
- **Grade Distribution** bar chart (O → F) powered by real DB data
- **CGPA Distribution** histogram (Outstanding → Poor bands)
- Top 8 performers leaderboard with 🥇🥈🥉 medals
- Winter Term 2025-26 overview card
- **Click "Registered Students"** → Full searchable student list with enrolled courses
- **Click "Active Courses"** → Full course list with department colours and enrollment bars

### 🔎 Student Search
- Search by roll number (supports partial match)
- Results show name, email, status — click any card to open transcript
- Fully theme-aware (Dark and Light mode text fix)

### 📜 Transcript View
- Semester-wise course breakdown with letter grades and grade points
- SGPA per semester, cumulative CGPA
- Grade colour coding: O=green, A+=indigo, B+=amber, F=red

### ✏️ Marks Entry
- Dynamic dropdowns for student and exam selection (populated from DB)
- Shows max marks guide per exam
- Calls stored procedures to auto-calculate grades, SGPA, CGPA on submit

### 🔔 Notifications Panel
- Exam commencement announcements (CS303, MATH201 endterms)
- Result publication announcements
- Unread badge counter, mark-as-read, mark-all-read

### ⚙️ Settings Panel
- **Personal Details** — edit name and email
- **Change Password** — with validation and show/hide toggle
- **Appearance** — Dark / Light theme (persisted in localStorage)
- **Notification Preferences** — toggle switches for each alert type
- **Security** — session info, 2FA status
- **Sign Out**

---

## 🗃️ Database Schema

- `students` — 63 registered students (S001–S063)
- `courses` — 12 courses across CS, Maths, Electronics, Physics
- `semesters` — Winter 2025-26, Fall 2023-24
- `exams` — Midterm + Endterm per course per semester
- `exam_results` — raw marks per student per exam
- `course_grades` — computed letter grade + grade point (stored procedure)
- `transcripts` — SGPA per student per semester
- `cumulative_cgpa` — running CGPA per student

---

## 🛠️ Local Setup

### Prerequisites
- Node.js >= 18, PostgreSQL >= 14, npm

### 1. Clone the repo
```bash
git clone https://github.com/SAK-SHI14/University-exam-processing-system.git
cd "University-exam-processing-system"
```

### 2. Set up the database
```bash
psql -U postgres -c "CREATE DATABASE ums_exam_db;"
psql -U postgres -d ums_exam_db -f database/schema.sql
psql -U postgres -d ums_exam_db -f database/procedures.sql
psql -U postgres -d ums_exam_db -f database/seed.sql
psql -U postgres -d ums_exam_db -f database/seed_winter_2025.sql
```

### 3. Configure backend
```bash
cd api
cp .env.example .env
# Edit .env — set DATABASE_URL and PORT
```

### 4. Run backend
```bash
cd api && npm install && npm run dev
# → http://localhost:5000
```

### 5. Run frontend
```bash
cd frontend && npm install && npm run dev
# → http://localhost:5173
```

---

## 📡 API Reference

| Method | Endpoint                             | Description                     |
|--------|--------------------------------------|---------------------------------|
| GET    | `/api/students`                      | All students (for dropdowns)    |
| GET    | `/api/students/search?roll=X`        | Search by roll number           |
| GET    | `/api/students/full-list`            | Students with enrolled courses  |
| GET    | `/api/students/courses-list`         | Courses with enrollment counts  |
| GET    | `/api/exams`                         | All exams                       |
| GET    | `/api/transcripts/:studentId`        | Student transcript              |
| POST   | `/api/results/enter`                 | Submit marks                    |
| GET    | `/api/dashboard/stats`               | Dashboard statistics            |
| GET    | `/api/dashboard/toppers`             | Top performers by SGPA          |
| GET    | `/api/dashboard/grade-distribution`  | Grade distribution chart data   |
| GET    | `/api/dashboard/cgpa-distribution`   | CGPA band histogram data        |

---

## 📁 Project Structure

```
University-exam-processing-system/
├── api/                    # Express backend
│   ├── server.js
│   └── src/
│       ├── controllers/
│       ├── routes/
│       └── utils/
├── frontend/               # React + Vite
│   └── src/
│       ├── components/     # NotificationsPanel, SettingsPanel, DataModals
│       └── pages/          # Dashboard, SearchStudent, TranscriptView, MarksEntry
└── database/               # SQL files
    ├── schema.sql
    ├── procedures.sql
    ├── seed.sql
    └── seed_winter_2025.sql
```

---

## 👩‍💻 Author

**Sakshi Verma** — [GitHub @SAK-SHI14](https://github.com/SAK-SHI14)
