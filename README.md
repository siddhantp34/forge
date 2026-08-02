# AuraForge

An AI app builder — describe what you want to build, and AuraForge scaffolds, codes, and previews it live in the browser.

🔗 **Live app:** [forge-three-gilt.vercel.app](https://forge-three-gilt.vercel.app)

## About

AuraForge lets users generate working web apps from natural-language prompts. It pairs an AI coding agent with an in-browser sandbox so generated code runs and updates instantly.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Auth:** Clerk
- **Database:** PostgreSQL via Prisma ORM (`@prisma/adapter-pg`) + Supabase
- **AI:** Google Gemini (`@google/genai`), Cline SDK
- **Live code preview:** Sandpack (`@codesandbox/sandpack-react`)
- **UI:** shadcn/ui, Tailwind CSS, Radix-based Base UI, Lucide icons, Framer Motion
- **Other:** Arcjet (security/rate limiting), Zod, Sonner (toasts), JSZip

## Project Structure

```
.
├── actions/       # Server actions
├── app/           # Next.js App Router routes and pages
├── components/    # Reusable UI components
├── lib/           # Shared utilities and clients
├── prisma/        # Prisma schema and migrations
├── public/        # Static assets
├── types/         # Shared TypeScript types
└── proxy.ts       # Proxy configuration
```

## Getting Started

### Prerequisites

- Node.js 20+
- A PostgreSQL database (e.g. via Supabase)
- API keys for Clerk, Supabase, Google Gemini, and Arcjet

### Installation

```bash
git clone https://github.com/siddhantp34/forge.git
cd forge
npm install
```

### Environment Variables

Create a `.env` file in the project root with:

```env
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
ARCJET_KEY=
```

### Database Setup

```bash
npx prisma generate
npx prisma migrate dev
```

### Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Deployment

The project is configured for [Vercel](https://vercel.com) via `vercel.json` and is currently deployed at [forge-three-gilt.vercel.app](https://forge-three-gilt.vercel.app).

## License

No license specified yet.
