# StudyFlow – Student Task Management System

A modern, responsive Student Task Management System built using AI-assisted development with Lovable. StudyFlow helps students organize academic tasks, track their progress, manage priorities and stay productive through a centralized dashboard.

## Overview

StudyFlow is a full-stack web application designed to simplify academic task management.

Students can create accounts, manage their personal tasks, assign categories and priorities, track completion progress and monitor upcoming deadlines.

The application provides an intuitive dashboard with real-time task statistics and a responsive interface for desktop and mobile devices.

## Features

### 1. User Authentication
- Student registration with full name, email and password.
- Student login and logout.
- Email verification for newly registered accounts.
- Personalized dashboard displaying the student's name.
- Individual student data isolation.

### 2. Dashboard
- Total tasks overview.
- Completed tasks count.
- Pending tasks count.
- Overdue tasks count.
- Overall task completion progress.
- Personalized student greeting.

### 3. Task Management
- Create new academic tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Assign categories to tasks.
- Set task priorities.
- Add optional due dates.

### 4. Search and Filtering
- Search tasks.
- Filter tasks based on their status.
- Organize tasks using categories and priorities.

### 5. Responsive Design
- Modern dashboard interface.
- Responsive layouts.
- Desktop and mobile compatibility.
- Reusable UI components.

### 6. Data Persistence
- Persistent storage of student tasks.
- Individual student task management.
- Backend integration through Lovable Cloud.

## Technology Stack

| Technology | Purpose |
|---|---|
| Lovable | AI-assisted application development |
| React | Frontend development |
| TypeScript | Type-safe application logic |
| Tailwind CSS | Responsive styling |
| Vite | Development and build tooling |
| Lovable Cloud | Backend services and data persistence |
| GitHub | Version control and source code management |

**Database:** Lovable Cloud manages the application's backend data. Verify the underlying database configuration before describing it as a separately configured Supabase or PostgreSQL deployment.

## Application Architecture

```text
              STUDENT
                 |
                 v
          WEB APPLICATION
                 |
                 v
          REACT FRONTEND
                 |
                 v
           TYPESCRIPT
                 |
                 v
          TAILWIND CSS
                 |
                 v
           BACKEND LAYER
                 |
                 v
           LOVABLE CLOUD
                 |
          +------+------+
          |             |
          v             v
    AUTHENTICATION   DATA STORAGE
          |             |
          +------+------+
                 |
                 v
          STUDENT DATA
```

## Project Structure

The project follows a component-based React architecture.

```text
academiateam-plan
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── integrations/
│   ├── lib/
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── package-lock.json
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

*Note: The structure above is illustrative. Refer to the actual repository for the complete directory structure.*

## Getting Started

### Prerequisites

Install the following:

- Node.js (LTS version)
- npm
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/A-Sai-Suraj/academiateam-plan.git
```

### 2. Navigate to the Project

```bash
cd academiateam-plan
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Configure the environment variables required by the generated application.

Use the project's existing environment variable template or inspect its integration configuration to identify the required values.

Do not commit API keys, passwords or private credentials.

### 5. Run the Development Server

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

## Application Workflow

1. A student opens StudyFlow.
2. The student registers using their name, email and password.
3. The student verifies their email.
4. After authentication, the student accesses the personalized dashboard.
5. The student creates academic tasks.
6. Tasks can be categorized and assigned priorities.
7. Students can update task information or mark tasks as completed.
8. Dashboard statistics reflect task progress.
9. Task information remains stored for subsequent sessions.

## Learning Outcomes

This project was developed as part of a full-stack web development ramp-up.

The project provides practical exposure to:

- AI-assisted application development using Lovable.
- React component-based architecture.
- TypeScript fundamentals.
- Responsive UI development using Tailwind CSS.
- Authentication workflows.
- Backend integration.
- Database persistence.
- CRUD operations.
- Git and GitHub integration.
- Application debugging and testing.

## Future Enhancements

Potential improvements include:

- Calendar-based task management.
- Academic timetable integration.
- Task reminders and notifications.
- Collaborative study groups.
- File attachments for assignments.
- Advanced analytics.
- Integration with external academic platforms.

## Project Information

**Project Name:** StudyFlow  
**Workspace / Project:** Academiateam Plan  
**Project Type:** Full-Stack Web Application  
**Development Approach:** AI-Assisted Development / Vibe Coding  
**Primary Platform:** Lovable

## Author

Developed as a practical web development ramp-up project to gain hands-on experience with modern web technologies and AI-assisted application development.

---

*StudyFlow – Organize your academics. Track your progress. Stay productive.*
