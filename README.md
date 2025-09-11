# Store Ratings Platform

A complete implementation of the **Store Ratings** challenge.

---

## Quick Start

You can run the project via **npm** (recommended) or **Docker**.

### 1️⃣ Using npm (Recommended)

#### Backend
<<<<<<< HEAD
=======

>>>>>>> 4e973df4b54338a1f21488d670c0203624c9390c
```bash
cd backend
npm install
npm run dev
<<<<<<< HEAD
```

API will be available at: [http://localhost:4000/health](http://localhost:4000/health)
=======

API will be available at: http://localhost:4000/health
>>>>>>> 4e973df4b54338a1f21488d670c0203624c9390c

#### Frontend

```bash
<<<<<<< HEAD
cd frontend
npm install
npm run dev
```

Frontend will be available at: [http://localhost:5173](http://localhost:5173)

---
=======
cd backend
npm install
npm run dev or npm start

>>>>>>> 4e973df4b54338a1f21488d670c0203624c9390c

### 2️⃣ Using Docker (Optional)

```bash
docker compose up -d --build
<<<<<<< HEAD
```

API: [http://localhost:4000/health](http://localhost:4000/health) → returns `{ ok: true }`
Web: [http://localhost:5173](http://localhost:5173)

---

## Seeded Admin Account

* **Email:** [admin@demo.com](mailto:admin@demo.com)
* **Password:** Admin\@123!

---

## Mapping to Requirements

* **Authentication & Roles:** Single login + roles (ADMIN, USER, OWNER) + normal-user signup → `backend/routes/auth.ts`, frontend login/signup pages.
* **Admin:** Metrics, users list (filters/sorting), user detail (owner average), store list with overall rating, create store → `backend/routes/admin.ts` + `/pages/admin/*`.
* **User:** Store list with overall rating and my rating, submit/modify rating (1–5) → `backend/routes/stores.ts` + `/pages/Stores.tsx`.
* **Owner:** Dashboard → `backend/routes/owner.ts` + `/pages/owner/Dashboard.tsx`.
* **Validations:** Name (20–60 chars), Address (≤400 chars), Password (8–16 chars with 1 uppercase + 1 special), Email → shared Zod schemas on both backend and frontend.
* **Security:** HTTP-only JWT cookies, bcrypt, helmet, CORS, simple rate limiting.
* **Database:** Prisma schema + seed → `backend/prisma/*` and `backend/src/seed.ts`.

---

## Development Notes

* **Reset database:** Run `npm run seed` in the backend to reseed the database.
* **Run frontend & backend simultaneously:** Use two terminal windows — one for backend `npm run dev` and one for frontend `npm run dev`.
* **Default ports:** Backend → 4000, Frontend → 5173

=======

API: http://localhost:4000/health   → returns { ok: true }

Web: http://localhost:5173


Seeded Admin Account

Email: admin@demo.com

Password: Admin@123!



Mapping to Requirements

Authentication & Roles: Single login + roles (ADMIN, USER, OWNER) + normal-user signup → backend routes/auth.ts, frontend login/signup pages.

Admin: Metrics, users list (filters/sorting), user detail (owner average), store list with overall rating, create store → routes/admin.ts + /pages/admin/*.

User: Store list with overall rating and my rating, submit/modify rating (1–5) → routes/stores.ts + /pages/Stores.tsx.

Owner: Dashboard (raters list + average) → routes/owner.ts + /pages/owner/Dashboard.tsx.

Validations: Name (20–60 chars), Address (≤400 chars), Password (8–16 chars with 1 uppercase + 1 special), Email → shared Zod schemas on both backend and frontend.

Security: HTTP-only JWT cookies, bcrypt, helmet, CORS, simple rate limiting.

Database: Prisma schema + seed → backend/prisma/* and backend/src/seed.ts.



Development Notes

Reset database: Run npm run seed in the backend to reseed the database.

Run frontend & backend simultaneously: Use two terminal windows—one for backend npm run dev and one for frontend npm run dev.

Default ports: Backend → 4000, Frontend → 5173.
>>>>>>> 4e973df4b54338a1f21488d670c0203624c9390c
