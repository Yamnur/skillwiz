# SkillKwiz

SkillKwiz is a Next.js web app presenting skill-assessment solutions for recruitment and employee development.

## Pages

- `/` — Landing page
- `/about` — About SkillKwiz
- `/blog` — Blog
- `/services` — Employer and employee service flows

The service flows are currently a front-end demo; connect an authentication service and backend to support persistent accounts and data.

## Getting started

Requirements: Node.js and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
pnpm build
pnpm start
```

## Deployment

Import the GitHub repository into [Vercel](https://vercel.com). Vercel detects Next.js automatically; use the repository root as the project root. Pushes to `main` trigger production deployments.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
