# HR Buddy

An AI assistant POC for HR-related queries and tasks.

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework for full-stack development
- [Drizzle ORM](https://orm.drizzle.team/) - TypeScript-first ORM for database interactions
- [Ai SDK 6.0](https://ai-sdk.dev/) - AI tools and utilities for building AI-powered applications
- [AI Elements](https://ai-elements.dev/) - UI components for AI interactions
- [zod](https://zod.dev/) - TypeScript-first schema validation library

## Getting Started

copy `.env.example` to `.env.local` and fill in your database credentials and AI Gateway API key.

```bash
AI_GATEWAY_API_KEY=<your_api_key_here>
DATABASE_URL=postgres://<your_db_user>:<your_db_password>@localhost:5432/<your_db_name>
```

## Database Setup

generate the database schema and run migrations:

```bash
pnpm run db:generate
pnpm run db:migrate
```

## Seeding the Database

seed the database with initial data:

```bash
pnpm run db:seed
```

## Running the Application

start the development server:

```bash
pnpm run dev
```

### Running AI SDK Devtools

to inspect AI interactions and embeddings, run the AI SDK Devtools:

```bash
pnpm run devtools
```

## Project Structure

- `lib/` - Contains application logic, including database interactions and AI utilities
  - `db/` - Database schema and migration files
  - `actions/` - Server actions for handling business logic
  - `ai/` - AI-related utilities, such as embedding generation
  - `utils/` - General utility functions
- `app`/ - Next.js application code, including pages and components
- `mock/` - Mock data for seeding the database
- `components/` - Reusable UI components from AI Elements
- `public/` - Static assets
