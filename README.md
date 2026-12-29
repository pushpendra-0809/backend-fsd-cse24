# Backend FSD Training — CSE-24 (ABES Engineering College)

This repository contains all **Full Stack Development (Backend FSD)** training deliverables, including classwork exercises, hands-on assignments, and the final full-stack **College ERP** project.

---

## Featured Project: College ERP

A full-stack Academic & Campus Management ERP featuring **Student**, **Faculty**, and **Admin** portals with role-based access control (RBAC), attendance & marks tracking, assignment workflows, Excel exports, and production security hardening.

| Deliverable | Link |
| :--- | :--- |
| **Live Hosted App (Frontend)** | https://project-erp-three.vercel.app/login |
| **Backend Health Check (API)** | https://abes-erp-backend.onrender.com/api/health |
| **Project Repository** | https://github.com/pushpendra-0809/project_erp |
| **Local Path (Submodule)** | [`Project/ERP`](Project/ERP) |

> See [`Project/ERP/README.md`](Project/ERP/README.md) for complete architecture details, demo credentials, and local setup instructions.

---

## Repository Structure

```text
backend-fsd-cse24/
├── Project/
│   └── ERP/                  # Full-stack College ERP (Git submodule -> project_erp)
├── Assignments/              # Practical assignments (Node.js, Express, React, MongoDB, GraphQL)
├── ClassWork/                # In-class demos & lab exercises
├── .gitmodules               # Submodule configuration for Project/ERP
└── .gitignore
```

---

## Assignments

| Folder / File | Topic / Description |
| :--- | :--- |
| [`Assignments/Aug25`](Assignments/Aug25) | Node.js server & JSON student data handling |
| [`Assignments/Aug27.js`](Assignments/Aug27.js) | Asynchronous JavaScript / Node.js practice |
| [`Assignments/Express_React_Assignment4`](Assignments/Express_React_Assignment4) | Full-stack Express + React (Vite) product app |
| [`Assignments/Express_Search`](Assignments/Express_Search) | Express + React search application with file serving |
| [`Assignments/graphQL`](Assignments/graphQL) | GraphQL API implementation |
| [`Assignments/MongoDb`](Assignments/MongoDb) | MongoDB CRUD & database integration |
| [`Assignments/Product Rest Api`](Assignments/Product%20Rest%20Api) | RESTful Product API with Express.js |
| [`Assignments/Sep15_Portfolio`](Assignments/Sep15_Portfolio) | Portfolio web application |
| [`Assignments/Sep22_Assignment5`](Assignments/Sep22_Assignment5) | Full-stack Express + React (Vite) Assignment 5 |
| [`Assignments/studentapp`](Assignments/studentapp) | Student management Express web app |
| [`Assignments/NodeJS_Practice_Questions_Promises_AsyncAwait_EventLoop_Solutions.docx`](Assignments/NodeJS_Practice_Questions_Promises_AsyncAwait_EventLoop_Solutions.docx) | Node.js Promises, Async/Await & Event Loop solutions |

---

## ClassWork

| Folder / File | Topic / Description |
| :--- | :--- |
| [`ClassWork/July 28`](ClassWork/July%2028) | HTML, JavaScript & JSON data exercises |
| [`ClassWork/Aug18`](ClassWork/Aug18) | Node.js file system (`fs`) & module demos |
| [`ClassWork/FindRoute`](ClassWork/FindRoute) | Custom HTTP / Express routing lab |
| [`ClassWork/Express_HTML`](ClassWork/Express_HTML) | Serving static HTML pages (`index`, `about`, `contact`) with Express |
| [`ClassWork/REST API`](ClassWork/REST%20API) | Express REST API fundamentals |
| `ClassWork/*.js`, `July21.html` | ES6+, Event Loop, HTTP `server.js`, and daily lab scripts |

---

## Tech Stack Covered

- **Core & Runtime:** JavaScript (ES6+), TypeScript, Node.js
- **Backend Frameworks & APIs:** Express.js, NestJS, REST APIs, GraphQL
- **Frontend:** React, Vite, Tailwind CSS, HTML5, CSS3
- **Databases & Caching:** MongoDB, PostgreSQL, Prisma ORM, Redis
- **DevOps & Deployment:** Git & GitHub, Docker Compose, GitHub Actions, Vercel, Render

---

## Getting Started

Clone this repository along with the `Project/ERP` submodule:

```bash
git clone --recurse-submodules https://github.com/pushpendra-0809/backend-fsd-cse24.git
cd backend-fsd-cse24
```

To run any individual assignment or classwork module:

```bash
cd <folder-path>
npm install
npm start   # or: node index.js / node server.js / npm run dev
```

---

## Author

**Pushpendra Kumar Verma** — CSE-24, ABES Engineering College  
GitHub: [@pushpendra-0809](https://github.com/pushpendra-0809)
