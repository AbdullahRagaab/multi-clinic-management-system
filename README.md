# Clinova: Multi-Branch Eye Clinic Management System

A web app for an eye clinic with several branches. Patients request appointments, receptionists approve them per branch, doctors run the visit (eye exam, prescription, follow-up), and the admin manages doctors and branches.

Built with the MERN stack: MongoDB, Express, React (Vite, Tailwind) and Node.js.

## Roles

| Role | What they can do |
| --- | --- |
| Patient | Register and log in, request an appointment at a branch, see requests, appointments, prescriptions and follow-ups, keep a medical profile, pay online (Razorpay or Stripe) |
| Receptionist | Log in to the receptionist portal, see and approve or reject appointment requests for their own branch(es), check patients in (opens a visit) |
| Doctor | Log in, see appointments and open visits, record the eye exam, write prescriptions, schedule follow-ups, close the visit |
| Admin | Log in, add doctors, see all appointments and the dashboard, create receptionist accounts |

Receptionists and doctors only see patients they have a visit or request with (receptionists: only in their own branches).

## Project structure

```
backend/    Express API (controllers, routes, models, middleware, tests)
frontend/   React app (patient site, receptionist portal, doctor and admin portal)
.github/    CI workflow (backend tests, frontend build)
```

Main URLs in the frontend: `/` (patients), `/staff/login` (receptionist), `/admin/login` (admin and doctor).

## Run it locally

You need Node.js 18 or newer and a MongoDB database (local or Atlas).

1. Backend

   ```bash
   cd backend
   npm install
   cp .env.example .env     # then fill in the values
   npm run server           # API on http://localhost:4000
   ```

2. Frontend

   ```bash
   cd frontend
   npm install
   cp .env.example .env     # set VITE_BACKEND_URL to the backend URL
   npm run dev
   ```

## Run it with Docker

One command starts MongoDB, the API and the web app. You need Docker with Compose.

```bash
cp .env.docker.example .env     # fill in JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD_HASH
docker compose up --build
```

- Web app: http://localhost:8080
- API: http://localhost:4000
- Data is kept in the `mongo-data` volume. `docker compose down -v` removes it.
- All secrets come from `.env` (ignored by git). Nothing secret is in the images or the repo.
- `VITE_BACKEND_URL` is baked into the web app at build time. Change it in `.env` and rebuild if the API is not on localhost:4000.

CI (`.github/workflows/ci.yml`) runs the backend tests, the frontend build, and a Docker job that builds both images, starts the stack with compose and smoke-tests it. On a push to `main` it also publishes the images to GitHub Container Registry (`clinova-backend`, `clinova-frontend`). Production on Render and Vercel is unchanged.

### Environment variables (backend)

See `backend/.env.example` for the full list. The important ones:

- `MONGODB_URI`, `JWT_SECRET`: required.
- `DB_NAME`: database name (default `prescripto`, kept so existing data is found).
- `CORS_ORIGINS`: allowed frontend origins, comma separated (for example `https://clinic.example.com`). Required in production. If empty, only localhost dev origins work.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`: admin login. Make the hash with
  `node -e "console.log(require('bcrypt').hashSync('YOUR_PASSWORD',10))"`.
  `ADMIN_PASSWORD` (plain text) still works as a fallback, but the hash is preferred.
- `CLOUDINARY_*`: image uploads (doctor photos, patient photos).
- `RAZORPAY_*`, `STRIPE_SECRET_KEY`: online payment, optional.

## Creating the first receptionist

Receptionist accounts can only be created by the admin. Log in as admin to get a token, then call:

```bash
curl -X POST http://localhost:4000/api/staff/register \
  -H "Content-Type: application/json" -H "atoken: <ADMIN_TOKEN>" \
  -d '{"name":"Sara","email":"sara@example.com","password":"a-strong-password","phone":"0100000000","branchId":"<BRANCH_ID>"}'
```

## Security notes

- Login tokens expire (patients 7 days, doctors, receptionists and admin 1 day).
- Login and register routes are rate limited (20 attempts per 15 minutes per IP).
- Request fields on login and register must be plain strings (blocks NoSQL injection).
- Uploads: JPG, PNG or WEBP only, up to 5 MB.
- Access to medical records is checked per patient and per branch.
- CORS only allows the origins in `CORS_ORIGINS`.
- Errors returned to clients are generic; details are only in the server log.
- A doctor cannot be double booked: slots are reserved atomically and a unique index blocks two approved appointments at the same time.

## Tests and CI

```bash
cd backend && npm test          # quick unit tests (auth, roles, validation, CORS, errors)
cd backend && npm run test:e2e  # full end-to-end test on a throwaway in-memory MongoDB (downloads a MongoDB binary on first run)
cd frontend && npm run build
```

GitHub Actions runs both on every push to `main` and on pull requests.

## Deployment

- Frontend: any static host. `frontend/vercel.json` already rewrites all paths to the app for Vercel. Set `VITE_BACKEND_URL` in the host settings.
- Backend: any Node host. Set the environment variables above.

## License

MIT. Based on an open source hospital management template by Niraj Kumar (see `LICENSE.md`).
