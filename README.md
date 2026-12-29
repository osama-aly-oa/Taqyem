<div align="center">

# Taqyem

**A full-stack platform for timed assessments with AI-assisted grading.**

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)

[![Taqyem preview showing quiz creation, an invitation, a timed attempt and results](docs/demo/Taqyem_Preview.gif)](https://cdn.jsdelivr.net/gh/osama-aly-oa/Taqyem@b7fa5b2d2f49787e48a064f1942aed557e66e6ed/docs/demo/Taqyem_Demo.mp4)

[**Watch demo**](https://cdn.jsdelivr.net/gh/osama-aly-oa/Taqyem@b7fa5b2d2f49787e48a064f1942aed557e66e6ed/docs/demo/Taqyem_Demo.mp4) (4:30) · [Engineering decisions](#engineering-decisions) · [Run locally](#getting-started)

</div>

Educators can build a quiz from a shared question bank, invite a class and review submissions. Students take one timed attempt per quiz, with answers saved as they work. The educator decides when results become visible.

| Educator · Quiz catalog | Student · Timed attempt |
| --- | --- |
| ![Educator dashboard listing quizzes](frontend/docs/screenshots/admin-quizzes.png) | ![Student answering a timed quiz](frontend/docs/screenshots/student-attempt.png) |

## How an assessment works

1. **Prepare questions.** Write multiple-choice, true/false or open-ended questions, reuse items from the bank, or review AI-generated drafts from a topic, text, PDF or image.
2. **Publish and invite.** Set the availability window, time limit, passing score and results policy. Invite students by email, track delivery and resend failed invitations.
3. **Take the quiz.** Students can resume an active attempt with their saved answers. The server submits expired attempts automatically.
4. **Review results.** Educators can review flagged events, override AI-assisted essay scores and inspect performance by quiz or question.

Students can also ask questions about uploaded documents. The chat interface is hidden during graded attempts.

## Engineering decisions

| Problem | How Taqyem handles it |
| --- | --- |
| A teacher edits a quiz after students have started. | The [quiz service](backend/src/modules/admin-quizzes/admin-quizzes.service.ts) locks timing and passing scores while allowing title edits. Each [attempt](backend/docs/ATTEMPTS_SCORING_INTEGRITY_CONTRACT.md) keeps a snapshot of the questions students saw. |
| A student refreshes the page during a timed quiz. | The client restores saved answers. A [database constraint](backend/prisma/schema.prisma) limits each student to one attempt per quiz. |
| A class list contains duplicates or invalid addresses. | The [invitation service](backend/src/modules/invitations/admin-invitation-status.service.ts) reports an outcome for each address. The [launch wizard](frontend/src/features/adminQuizzes/pages/LaunchQuizWizardPage.jsx) shows separate counts for sent, failed, duplicate and invalid entries. |

## My contributions

I’m **Osama Aly**. Our team built Taqyem during the Sprints internship. I worked across the React client and NestJS API on quiz administration, publishing and email invitations. I also integrated question bank editing into the quiz workflow and built the invitation tracker.

In a follow-up change, I [fixed a scheduling bug and improved validation](https://github.com/osama-aly-oa/Taqyem/commit/65a503172840863a1b7429d53937d15e782089f9). Editing a title could shift a quiz scheduled for noon in Istanbul to 9 AM. The form now displays local time and preserves the original timestamp when the teacher leaves it unchanged. I also added checks for partial schedule updates and passing scores, and surfaced invalid addresses in the launch wizard.

[Backend tests](backend/src/modules/admin-quizzes/admin-quizzes.service.spec.ts) · [Frontend tests](frontend/tests/quizForm.test.js)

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
| Frontend | React 19, JavaScript, Vite, React Router, Redux Toolkit Query |
| Styling | Tailwind CSS |
| Backend | Node.js, NestJS, TypeScript, REST, Swagger |
| Data | PostgreSQL, pgvector, Prisma |
| AI | Groq, OpenAI embeddings, Tesseract.js OCR |
| Email | Nodemailer, SMTP (Brevo supported) |
| Testing | Jest, Supertest, Node.js test runner |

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

The API defaults to [http://localhost:3000](http://localhost:3000), with Swagger at [http://localhost:3000/api](http://localhost:3000/api). Seeding creates [demo accounts for both roles](frontend/README.md#demo-accounts). Set `EMAIL_DELIVERY_ENABLED=0` in `backend/.env` to simulate invitations without sending email.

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
| `frontend` | `node --test tests/quizForm.test.js` | Check local times and invitation summaries |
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

Thanks to the frontend, backend and design contributors for their work on the platform, and to the Sprints mentors for their guidance.
