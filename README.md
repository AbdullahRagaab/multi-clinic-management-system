# Clinova: Multi-Branch Clinic Management System

[![CI](https://github.com/AbdullahRagaab/multi-clinic-management-system/actions/workflows/ci.yml/badge.svg)](https://github.com/AbdullahRagaab/multi-clinic-management-system/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE.md)

A clinic that works across several branches and several specialties still books appointments over the phone and writes prescriptions on paper. Clinova puts the whole visit in one web app: the patient requests an appointment at a branch, reception approves it and checks the patient in, the doctor records the exam and writes the prescription, and the patient finds that prescription as a PDF in their own account.

**Live demo:** https://multi-clinic-management-system.vercel.app

**Demo video:** https://www.linkedin.com/feed/update/urn:li:activity:7533598158011035648/

<sub>First load can take up to a minute. The API runs on a free Render plan and sleeps when it is idle.</sub>

![Clinova home page](docs/screenshots/01-home-light.jpg)

## Engineering highlights

- **Atomic slot booking.** A booking reserves its slot in one atomic write, and a unique index on doctor, date and time rejects a second approved appointment for the same slot. Two patients cannot end up in the same chair, even when the requests arrive together.
- **Access scoped by role and branch.** Receptionists only see and approve requests for their own branch, doctors only see patients they have a visit or a request with, and every read of a medical record is checked against the patient and the branch.
- **Six languages with right-to-left.** English, Arabic, French, German, Italian and Spanish through react-i18next, with the Arabic UI mirrored end to end, plus a dark theme that follows the device or the user's saved choice.
- **Prescriptions as A4 PDFs.** Six specialty layouts (ophthalmology, dental, pediatrics, dermatology, cardiology, gynecology) rendered as a print-ready page that prints or saves to PDF from the browser, in Arabic or English, for the doctor and for the patient.
- **Tests and CI on every push.** Unit tests with the Node test runner and an end-to-end suite on a throwaway in-memory MongoDB. GitHub Actions runs both, builds the frontend, smoke-tests the Docker stack and publishes images to GHCR.

## Screenshots

### Patient site

| Light | Dark |
| --- | --- |
| ![Home, light](docs/screenshots/01-home-light.jpg) | ![Home, dark](docs/screenshots/02-home-dark.jpg) |
| ![Our doctors, light](docs/screenshots/03-doctors-light.jpg) | ![Our doctors, dark](docs/screenshots/04-doctors-dark.jpg) |
| ![Request an appointment, light](docs/screenshots/05-request-appointment-light.jpg) | ![Request an appointment, dark](docs/screenshots/06-request-appointment-dark.jpg) |

### Doctor portal

| Visit and prescription | Prescription as a PDF |
| --- | --- |
| ![Doctor writing a prescription](docs/screenshots/07-doctor-visit-prescription-light.jpg) | ![Prescription ready to print or save as PDF](docs/screenshots/10-prescription-pdf-light.jpg) |
| ![Doctor visit, dark](docs/screenshots/08-doctor-visit-prescription-dark.jpg) | ![Doctor appointments](docs/screenshots/09-doctor-appointments-light.jpg) |

### Admin

| Dashboard, light | Dashboard, dark |
| --- | --- |
| ![Admin dashboard, light](docs/screenshots/11-admin-dashboard-light.jpg) | ![Admin dashboard, dark](docs/screenshots/12-admin-dashboard-dark.jpg) |

### Arabic and mobile

| Arabic home, light | Arabic home, dark |
| --- | --- |
| ![Arabic home page, light](docs/screenshots/13-arabic-home-light.jpg) | ![Arabic home page, dark](docs/screenshots/14-arabic-home-dark.jpg) |

| Mobile home | Mobile doctors | Mobile booking |
| --- | --- | --- |
| ![Mobile home](docs/screenshots/15-mobile-home-light.jpg) | ![Mobile doctors](docs/screenshots/17-mobile-doctors-light.jpg) | ![Mobile booking](docs/screenshots/18-mobile-request-appointment-light.jpg) |
| ![Mobile home, dark](docs/screenshots/16-mobile-home-dark.jpg) | ![Mobile home in Arabic](docs/screenshots/19-mobile-arabic-home-light.jpg) | |

All data in the screenshots is test data.

## Features

- **Appointments per branch.** Every branch keeps its own schedule and its own reception, and a doctor's slots are reserved atomically.
- **Prescriptions per specialty.** Six layouts, one per specialty, with medications, instructions and a validity date, ready to print or save as a PDF.
- **Doctor profiles with photo upload.** A crop and zoom tool on upload so every photo fits the doctor card.
- **Dark mode.** A sun and moon switch in every top bar. The choice is saved in the browser, and with no saved choice the app follows the device.
- **Six languages with RTL.** English, Arabic (right to left), French, German, Italian and Spanish.
- **Manual payments.** Payment happens in the clinic's own payment app (InstaPay, Vodafone Cash and similar) outside the site, then a payment claim is confirmed or rejected in the portal. No card data ever touches the app.

## Roles

| Role | What they can do |
| --- | --- |
| Patient | Register and log in, request an appointment at a branch, follow requests, appointments, prescriptions and follow-ups, keep a medical profile, send a payment claim |
| Receptionist | Work the portal for their own branch: approve or reject requests, confirm payments, check patients in to open a visit |
| Doctor | See appointments and open visits, record the exam, write prescriptions, schedule follow-ups, close the visit |
| Admin | Add doctors and receptionists, manage doctor photos and visibility, see all appointments and the dashboard, set the clinic currency and payment apps |

## Tech stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, react-i18next
- **Backend:** Node.js, Express, MongoDB with Mongoose, JWT auth, bcrypt, Helmet, rate limiting
- **Images:** Cloudinary
- **Tests:** Node test runner, an end-to-end suite on an in-memory MongoDB
- **Delivery:** Docker and Docker Compose, images on GitHub Container Registry, Vercel for the frontend, Render for the API

## Project structure

```
backend/    Express API (controllers, routes, models, middleware, tests)
frontend/   React app (patient site, receptionist portal, doctor and admin portal)
.github/    CI workflow (backend tests, frontend build, Docker smoke test, image publish)
```

Main frontend URLs: `/` (patients), `/staff/login` (receptionist), `/admin/login` (admin and doctor).

## Run it locally

You need Node.js 18 or newer and a MongoDB database, local or Atlas.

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

### Create the first receptionist

Receptionist accounts can only be created by the admin. Log in as admin to get a token, then call:

```bash
curl -X POST http://localhost:4000/api/staff/register \
  -H "Content-Type: application/json" -H "atoken: <ADMIN_TOKEN>" \
  -d '{"name":"Sara","email":"sara@example.com","password":"a-strong-password","phone":"0100000000","branchId":"<BRANCH_ID>"}'
```

## Run it with Docker

One command starts MongoDB, the API and the web app. You need Docker with Compose.

```bash
cp .env.docker.example .env     # fill in JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD_HASH
docker compose up --build
```

- Web app: http://localhost:8080
- API: http://localhost:4000
- Data lives in the `mongo-data` volume. `docker compose down -v` removes it.
- All secrets come from `.env`, which git ignores. Nothing secret is in the images or the repo.
- `VITE_BACKEND_URL` is baked into the web app at build time. Change it in `.env` and rebuild if the API is not on localhost:4000.

## Environment variables

The full list is in `backend/.env.example`. The ones that matter:

- `MONGODB_URI`, `JWT_SECRET`: required.
- `DB_NAME`: database name, default `prescripto`, kept so existing data is found.
- `CORS_ORIGINS`: allowed frontend origins, comma separated, for example `https://clinic.example.com`. Required in production. When it is empty only localhost dev origins work.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`: the admin login. Make the hash with
  `node -e "console.log(require('bcrypt').hashSync('YOUR_PASSWORD',10))"`.
- `CLOUDINARY_*`: image uploads for doctor and patient photos.
- `STRIPE_SECRET_KEY`: optional.

## Security

- Login tokens expire: patients after 7 days, doctors, receptionists and admin after 1 day.
- Login and register are rate limited to 20 attempts per 15 minutes per IP.
- Login and register fields must be plain strings, which blocks NoSQL injection.
- Uploads accept JPG, PNG or WEBP only, up to 5 MB.
- Access to medical records is checked per patient and per branch.
- CORS only allows the origins listed in `CORS_ORIGINS`.
- Errors returned to clients are generic. Details stay in the server log.
- A doctor cannot be double booked: slots are reserved atomically and a unique index blocks two approved appointments at the same time.

## Tests and CI

```bash
cd backend && npm test          # unit tests: auth, roles, validation, CORS, errors
cd backend && npm run test:e2e  # end-to-end on a throwaway in-memory MongoDB
cd frontend && npm run build
```

GitHub Actions runs all three on every push to `main` and on every pull request. A Docker job builds both images, starts the stack with Compose and smoke-tests it. On a push to `main` it also publishes the images to GitHub Container Registry as `clinova-backend` and `clinova-frontend`.

## Deployment

- Frontend: any static host. `frontend/vercel.json` rewrites all paths to the app for Vercel. Set `VITE_BACKEND_URL` in the host settings.
- Backend: any Node host. Set the environment variables above.

## License

MIT, see `LICENSE.md`.
