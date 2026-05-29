# TaskForge

A fullstack **Kanban project management board** built with **React** and **Spring Boot**. Drag tasks across columns, set priorities, filter by assignee, and track project progress — all with a clean, responsive UI.

---

## Features

- **Kanban Board** — Drag-and-drop tasks across TODO, IN PROGRESS, REVIEW, DONE columns
- **Task CRUD** — Create, edit, delete tasks with title, description, priority, and assignee
- **Priority Levels** — Critical, High, Medium, Low with color-coded badges
- **Filtering** — Filter by status, priority, or assignee
- **Progress Tracking** — Visual progress bar per project
- **Persistent Storage** — H2 database with Spring Data JPA
- **REST API** — Full CRUD endpoints for tasks and projects

## Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend
- Java 17 + Spring Boot 3
- Spring Data JPA
- H2 Database
- Maven

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.8+

### 1. Clone the repository
```bash
git clone https://github.com/Rishk3/TaskForge.git
cd TaskForge
```

### 2. Start the Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend starts at `http://localhost:8084`

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5177`

### 4. Open in Browser
Visit `http://localhost:5177` — the frontend proxies API calls to the backend automatically.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| PATCH | `/api/tasks/{id}/status` | Move task to new status |

## Author

**Rishikesh Kumar**

- [GitHub](https://github.com/Rishk3)
- [LinkedIn](https://www.linkedin.com/in/Rishk3)
- [Instagram](https://www.instagram.com/rishky_an/)
- [LeetCode](https://leetcode.com/u/Rishk3)
- [Portfolio](https://rishkzone.netlify.app/)
