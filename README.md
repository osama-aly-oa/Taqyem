<div align="center">

# Taqyem

**A platform for creating, delivering and reviewing digital assessments.**

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)

</div>

## Video Demo

[![Watch the Taqyem video demo on YouTube](https://i.ytimg.com/vi/8d3A8DFd4U4/maxresdefault.jpg)](https://youtu.be/8d3A8DFd4U4)

[Watch the demo on YouTube](https://youtu.be/8d3A8DFd4U4)

## Overview

Taqyem helps educators organize cohort assessments from question authoring through delivery and review. Educators configure quizzes, invite students and review results in an administrative workspace. Students accept invitations, complete timed quizzes and view results when the assessment policy allows.

## Features

### Educators
- Create, edit, duplicate and publish quizzes through a guided workflow.
- Build and organize a shared question bank, copy questions into quizzes and edit quiz questions.
- Invite targeted groups by email, track invitation status and resend invitations.
- Review attempts, adjust essay grades and explore quiz and question analytics.

### Students
- Register, sign in and accept quiz invitations.
- View assigned quizzes, start timed attempts and save answers as they work.
- Access results according to the quiz's results policy.

### AI capabilities
- Generate editable question drafts from a topic, pasted text, PDF or image.
- Use AI-assisted essay grading with educator review and score overrides.
- Ask questions against ingested documents using retrieval-augmented generation (RAG).

### Assessment management
- Configure availability dates, duration, pass score and results visibility.
- Support multiple-choice, true/false and open-ended questions.
- Record attempt integrity events for review and automatically submit expired attempts.

## Architecture

The React client communicates with the NestJS API over HTTP. The API manages assessment workflows and persists data through Prisma. AI and email integrations run on the server.

```mermaid
flowchart TD
    E[Educator] --> Web[React / Vite web client]
    S[Student] --> Web
    Web -->|HTTP / JSON| API[NestJS API]
    API --> Quiz[Quiz, attempt and invitation modules]
    API --> AI[AI generation and retrieval modules]
    Quiz --> ORM[Prisma]
    AI --> ORM
    ORM --> DB[(PostgreSQL + pgvector)]
    AI --> Groq[Groq LLM API]
    AI --> Embeddings[OpenAI embeddings]
    Quiz --> Mail[SMTP mail transport]
```

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, React Router, Redux Toolkit Query |
| Styling | Tailwind CSS |
| Backend | NestJS, TypeScript, REST, Swagger |
| Data | PostgreSQL, pgvector, Prisma |
| AI | Groq, OpenAI embeddings, Tesseract.js OCR |
| Email | Nodemailer, SMTP (Brevo supported) |
| Testing | Jest, Supertest, ESLint |

## My Contributions

I am **Osama Aly**, a Full-Stack Developer Intern at Sprints. My work focused on quiz management across the frontend and backend.

| Area | My work |
| --- | --- |
| Frontend | Built the quiz administration interface, bulk invitation modal and invitation tracking table. Integrated admin API calls into the web workflow. |
| Backend | Implemented quiz CRUD and publishing operations, assessment settings, and bulk invitation handling with email delivery status. |
| Question management | Contributed to question bank integration and editing within quiz workflows. |
| Email | Supported targeted invitations through SMTP and documented Brevo configuration. |

The frontend and backend quiz administration and invitation commits reflect this work. The team developed the wider platform collaboratively, including student workflows, AI and analytics.

## Getting started

### Prerequisites

- Node.js 20.19+ on the 20.x line, or 22.12+.
- npm and PostgreSQL with the `vector` extension.
- Groq and OpenAI API keys for the corresponding AI features. SMTP configuration is needed for live email delivery.

### Backend

From the repository root, in a terminal

```bash
cd backend
npm ci
cp .env.example .env
```

Set `DATABASE_URL` to your PostgreSQL connection string, configure `JWT_SECRET` and set `FRONTEND_URL` to the web client's origin. Configure provider keys and SMTP settings as needed. See [backend configuration](backend/README.md#environment) for details.

```bash
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

The API defaults to [http://localhost:3000](http://localhost:3000), with Swagger at [http://localhost:3000/api](http://localhost:3000/api). Seeding creates local demo data.

### Frontend

In a second terminal, from the repository root

```bash
cd frontend
npm ci
cp .env.example .env
```

Set `VITE_API_BASE_URL` in `frontend/.env` to the API origin, for example `http://localhost:3000`. Then run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). On PowerShell, use `Copy-Item .env.example .env` in place of `cp` if preferred.

### Useful commands

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run build` | Build the web client |
| `frontend` | `npm run lint` | Run ESLint |
| `backend` | `npm run build` | Generate Prisma client and build the API |
| `backend` | `npm test` | Run Jest tests |
| `backend` | `npm run test:e2e` | Run end-to-end tests |

## Project documentation

- [Frontend guide](frontend/README.md)
- [Backend guide](backend/README.md)
- [Architecture](backend/docs/ARCHITECTURE.md)
- [AI question generation](backend/docs/AI_QUESTION_GENERATION.md)
- [Assessment and scoring contract](backend/docs/ATTEMPTS_SCORING_INTEGRITY_CONTRACT.md)

## Acknowledgments

Taqyem was developed collaboratively during the Sprints internship. Thanks to the frontend, backend and design contributors for their work on the platform, and to the Sprints mentors for their guidance.
