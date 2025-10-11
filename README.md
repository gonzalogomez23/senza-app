# 🧱 Senza APP

Full-stack monorepo built with **Turborepo + PNPM**, using  
**Next.js (frontend)**, **NestJS + Prisma (backend)**, and **Supabase + Stripe** for data and payments.

---

## 🚀 Tech Stack

| Layer    | Technology                                             |
|----------|--------------------------------------------------------|
| Monorepo | Turborepo + PNPM                                       |
| Frontend | Next.js 14 (App Router) + Tailwind v4 + shadcn/ui      |
| Backend  | NestJS + Prisma ORM + Supabase (PostgreSQL)            |
| Payments | Stripe Sandbox + Connect Accounts                      |
| Storage  | Supabase (S3-compatible Buckets)                       |
| CI/CD    | GitHub Actions + Vercel (frontend) + Railway (backend) |
| Quality  | TypeScript + Biome (ESLint + Prettier) + Husky hooks   |

---

## 🗂 Folder Structure

```
.
├── apps/
│   ├── client/     # Next.js client app
│   ├── landing/    # Next.js landing app
│   └── backend/    # NestJS API server
├── packages/
│   ├── ui/         # Shared React components + shadcn
│   └── types/      # Shared TypeScript types
├── turbo.json      # Turborepo pipeline config
├── pnpm-workspace.yaml
└── README.md
```

---

## ⚙️ Setup

### 1. Clone & Install

```bash
git clone git@github.com:senza-chef/senza-app.git
cd senza-app
pnpm install
```

### 2. Environment Variables

Each app keeps its own .env file.

🖥 Client — apps/client/.env

```
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_LANDING_URL=http://localhost:3001
```

🖥 Landing — apps/client/.env

```
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_CLIENT_URL=http://localhost:3002
```

⚙️ Backend — apps/backend/.env

```
NODE_ENV=development
PORT=4000
FRONTEND_ORIGIN=http://localhost:3001,http://localhost:3002
DATABASE_URL=postgresql://<use>:<password>@<host>:<port>/<db>
STRIPE_SECRET_KEY=sk_test_123
STRIPE_WEBHOOK_SECRET=whsec_123
STORAGE_BUCKET_URL=https://xxx.supabase.co/storage/v1/object/public/my-bucket
STORAGE_ACCESS_KEY_ID=your_key_id
STORAGE_SECRET_ACCESS_KEY=your_secret
STORAGE_REGION=eu-west-1
JWT_SECRET=change_me_to_a_32+_char_random_string
```

---

## 🧑 Development

Run apps in parallel:

```
pnpm dev
```

Turborepo runs:
*	apps/client → next dev
*	apps/landing → next dev
*	apps/backend → nest start --watch
* packages/ui → vite

---

## 🧰 Common Commands

| Action                 | Command                                     |
|------------------------|---------------------------------------------|
| Start all dev servers  | `pnpm dev`                                  |
| Build all packages     | `pnpm build`                                |
| Lint + Format          | `pnpm biome check .`                        |
| Run tests              | `pnpm test`                                 |
| Run Storybook          | `pnpm --filter packages/ui storybook`       |
| Run Prisma Studio      | `pnpm --filter apps/server prisma:studio`   |
| Generate Prisma Client | `pnpm --filter apps/server prisma:generate` |
| Apply migrations       | `pnpm --filter apps/server prisma:dev`      |
| Seed DB                | `pnpm --filter apps/server db:seed`         |

---

## 🧱 Database (Supabase + Prisma)
*	Hosted PostgreSQL via Supabase
*	ORM handled by Prisma
