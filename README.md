# SkillFit

SkillFit is a bilingual skill-exchange and local-jobs app. Users can offer
skills, request learning sessions using Time Credits, post jobs, and apply for
work. The project uses React/Vite, an Express API, Prisma, and MySQL/TiDB.

## Project layout

- [`frontend/`](./frontend/) — React app and Vite development server.
- [`backend/`](./backend/) — Express API, Prisma schema/migrations, and demo seed.
- [`deployment.md`](./deployment.md) — Vercel and single-server deployment guides.
- [`backend/README.md`](./backend/README.md) — backend setup details.

## Demo panels and logins

Start the app locally and sign in at `/login`.

| Panel | URL | Login ID (email) | Password |
| --- | --- | --- | --- |
| Admin panel | `/admin` | `admin@skillfit.test` | `password123` |
| User panel | `/dashboard` | `ayesha@skillfit.test` | `password123` |

The admin panel shows live database totals and lets admins enable or disable
accounts. The user panel shows the signed-in user's jobs, applications, skills,
sessions, and Time Credit activity. Signed-in users can manage their profile
(name, email, mobile number, address/location, and bio) at `/profile`; email and
password changes require the current password. Demo accounts are for local/test use only;
the seed command refuses to run when `NODE_ENV=production`.

## Local development

Use Node.js 20 LTS or newer. Configure the database in `backend/.env` using
[`backend/.env.example`](./backend/.env.example). Set `DATABASE_URL` to a
dedicated application database such as `skillfit` (not MySQL/TiDB's `sys`
system database), and set a private `JWT_SECRET`.

In one terminal:

```sh
cd backend
npm install
npm run prisma:generate
npm run db:migrate
npm run seed
npm run dev
```

In another terminal:

```sh
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>. The Vite development proxy forwards `/api` calls
to the backend at <http://localhost:5000>; no frontend API URL is needed for
local development. Check the API at <http://localhost:5000/api/health>.

`npm run seed` fills the demo categories, skill offers, jobs, applications,
sessions, reviews, and credit transactions. `npm run seed:reset` deletes and
recreates demo/test data; do not use it against production data.

## Useful commands

Run these from `backend/`:

```sh
npm run prisma:generate
npm run db:migrate
npm run seed
npm run seed:reset
npm run dev
```

Run these from `frontend/`:

```sh
npm run dev
npm run build
npm run preview
```

For production deployment, environment variables, CORS, and database setup,
see [`deployment.md`](./deployment.md).
