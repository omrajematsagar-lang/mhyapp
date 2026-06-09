# Nova AI

Nova AI is a modern AI chatbot platform built with Next.js, Tailwind CSS, Express, and PostgreSQL. It includes:

- Conversational AI chat interface
- AI streaming responses
- Chat history management
- Authentication with JWT
- Dark/light mode
- Voice input and text-to-speech
- File upload and document analysis
- AI settings, profiles, and export features

## Setup

1. Install Node.js 18 or newer and ensure `npm` is available on your PATH.
2. Copy `.env.example` to `.env` in the repository root.
3. Install dependencies for both workspaces:
   ```bash
   npm install
   cd apps/web && npm install
   cd ../api && npm install
   ```
3. Create the PostgreSQL database and run the schema script:
   ```bash
   psql "$DATABASE_URL" -f apps/api/db/schema.sql
   ```
4. Start the backend and frontend servers:
   ```bash
   npm run dev:api
   npm run dev:web
   ```

## Database

The database schema is defined in `apps/api/db/schema.sql`.
It includes:
- `users` for authentication data
- `chats` for conversation metadata
- `messages` for chat content
- `uploads` for user-uploaded file references

## Deployment

1. Build both apps:
   ```bash
   npm run build:web
   npm run build:api
   ```
2. Deploy the frontend as a Next.js application from `apps/web`.
3. Deploy the backend as a Node.js Express service from `apps/api/dist`.
4. Configure environment variables on the server for `DATABASE_URL`, `JWT_SECRET`, `OPENAI_API_KEY`, and storage credentials.

For production, use a managed PostgreSQL instance and secure S3 or cloud storage for uploads. Use HTTPS and a reverse proxy to serve the frontend and backend safely.

## Environment

Set the following variables in `.env`:

- `DATABASE_URL`
- `JWT_SECRET`
- `OPENAI_API_KEY`
- `UPLOAD_BUCKET`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `FRONTEND_ORIGIN=http://localhost:3000`
