# SkillFit backend

The API uses Prisma with MySQL (TiDB Cloud). Configure `DATABASE_URL` in `.env`
using the host and username in `.env.example`, and replace `PASSWORD` with the
URL-encoded database password. The URL should target an application database
such as `skillfit`, not TiDB's protected `sys` database. Keep `.env` private.

From this directory, install dependencies and prepare the database:

```sh
npm install
npm run prisma:generate
npm run db:migrate
npm run seed
npm run dev
```

`npm run db:migrate` applies the checked-in Prisma migrations. Use
`npm run db:push` only for local prototyping when you do not need migration
history. The repeatable seed command adds demo users, categories, skill offers,
jobs, applications, completed sessions, reviews, and credit transactions.
Demo accounts use the password `password123`; for example,
`poster@skillfit.test` owns the sample job posts and
`ayesha@skillfit.test` has sample skills, applications, sessions, and credits.
The admin panel is at `/admin` and the user panel is at `/dashboard`.
Signed-in users can edit their name, email, phone number, address/location, and bio from `/profile`. Email and password changes require the current password; passwords are stored as bcrypt hashes. The API endpoint is `PATCH /api/auth/me`.
The existing `users` table already includes the `name`, `email`, `password`, `phone`, `location`, and `bio` columns in the initial migration, so profile editing does not require an additional SQL migration.
Admin demo login: `admin@skillfit.test` / `password123`.
User demo login: `ayesha@skillfit.test` / `password123`.
Demo seed accounts are blocked when `NODE_ENV=production`.
`npm run seed:reset` clears seeded and session/application data before reseeding.
