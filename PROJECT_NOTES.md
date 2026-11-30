# websiteProject - Overview & Architecture Notes

This document contains the foundational architecture, design decisions, and roadmap for the **websiteProject** local bookmarking and media tracking platform.

---

## 1. Project Goal & Overview
A self-hosted, Dockerized bookmarking and media tracking web application allowing users to:
- Define customizable collections/categories (e.g. Manga, Movies, Books, Web Links).
- Configure custom metadata per item (ratings, genres, descriptions, pictures/cover URLs).
- Assign items to category-specific statuses (e.g. for Manga: "Reading", "Want to Read", "Completed").
- Filter, search, and sort items efficiently.
- Serve as a portfolio-grade, production-quality project demonstrating full-stack engineering, dynamic data modeling, and containerization.

---

## 2. Tech Stack Overview

| Layer | Technology | Role & Justification |
| :--- | :--- | :--- |
| **Frontend** | React + Vite + TypeScript + Tailwind CSS | Ultra-fast build tool and dev server (HMR), component-based UI, type safety, and modern utility-first responsive styling. |
| **Backend** | Node.js + Express + TypeScript | RESTful API server handling business logic, routing, and request validation. |
| **Database** | PostgreSQL | Robust relational database with `JSONB` support for flexible, user-defined custom attributes. |
| **ORM** | Prisma | Type-safe query builder and migration tool; guarantees SQL injection prevention through parameterized queries. |
| **DevOps** | Docker & Docker Compose | Multi-container zero-dependency setup (`docker compose up --build`), isolating frontend, backend, and DB. |

---

## 3. Technology Explanations & Concepts

### Node.js (Backend Runtime)
- **What:** Google Chrome's V8 JavaScript engine packaged to run standalone on the operating system.
- **Role:** Handles system access, networking, database connections, environment variables, and executes Express.
- **Why:** Enables TypeScript across both frontend and backend for unified language and shared interfaces.

### Vite (Frontend Dev Server & Bundler)
- **What:** Next-generation frontend tooling replacing legacy bundlers like Create React App.
- **Role:** Transpiles JSX/TSX and TypeScript into standard browser code with instant Hot Module Replacement (HMR).

### Prisma (ORM - Object-Relational Mapper)
- **What:** Modern database toolkit consisting of:
  1. `schema.prisma`: Declarative data models and relationships.
  2. `prisma migrate`: Automated SQL migration generation and schema synchronization.
  3. `Prisma Client`: Auto-generated, fully type-safe TypeScript query builder.
- **Role:** Safely interfaces with PostgreSQL, eliminates manual SQL queries, and guarantees compile-time type safety.

### PostgreSQL & Dynamic Data Modeling
- **Core Entities:** Relational tables for collections/categories, items, tags, and statuses.
- **Dynamic Attributes:** Utilizes PostgreSQL `JSONB` columns to let users store custom key-value attributes per category without altering database schemas.

---

## 4. Security Best Practices
- **SQL Injection Prevention:** Strictly parameterized queries via Prisma Client; zero raw string SQL concatenation.
- **Input Validation:** Strict request body validation with Zod schemas before hitting database queries.
- **XSS Protection:** Automatic JSX string escaping in React; avoid unsanitized HTML injections.
- **Security Headers & CORS:** Express configured with `helmet` middleware and restricted CORS origins.
- **Secrets Isolation:** All credentials stored in `.env` (git-ignored); standard `.env.example` provided for version control.

---

## 5. Architecture & Zero-Dependency Docker Experience
End-users only need Docker (such as Docker Desktop) installed. No host-level Node.js, npm, or PostgreSQL required.

```
websiteProject/
├── docker-compose.yml
├── .env.example
├── PROJECT_NOTES.md
├── client/                 # React + Vite + TypeScript + Tailwind CSS
│   ├── Dockerfile
│   └── src/
└── server/                 # Express + TypeScript + Prisma
    ├── Dockerfile
    ├── prisma/             # Schema & migrations
    └── src/
```

### Docker Compose Flow
1. **Database Container (`db`):** Official `postgres:16-alpine` image with persistent Docker volume.
2. **Backend Container (`api`):** Builds TypeScript, runs Prisma migrations on startup (`npx prisma migrate deploy`), and serves the REST API.
3. **Frontend Container (`web`):** Serves the Vite React application.

---

## 6. Implementation Roadmap
1. **Milestone 1:** Initialize repository structure (`client` and `server`) with TypeScript configurations.
2. **Milestone 2:** Configure `docker-compose.yml` with PostgreSQL and set up Prisma schema.
3. **Milestone 3:** Implement RESTful API endpoints with Zod validation for Categories, Items, and Statuses.
4. **Milestone 4:** Build the React frontend with responsive filtering, category switching, and item creation modals.
5. **Milestone 5:** Finalize Docker multi-stage builds and test zero-dependency startup.
