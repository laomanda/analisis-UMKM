# WarasUsaha

WarasUsaha adalah web check-up usaha UMKM. Aplikasi ini membantu pengguna mengisi kondisi usaha, melihat skor rule-based, membaca diagnosis Gemini, mendapatkan rencana pulih 7 hari, dan mengunduh hasil audit atau rencana pulih sebagai PNG tanpa login.

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- Zustand
- Fastify + TypeScript
- Zod
- Gemini API via backend
- html-to-image
- npm workspaces monorepo

## Struktur Project

- `apps/web`: frontend React/Vite
- `apps/api`: backend Fastify API
- `packages/shared`: type, schema, constants, scoring, payload cleaning, dan recovery plan shared

## Fitur Utama

- Landing page WarasUsaha
- Check-up wizard guest-first
- Backend validation dan scoring resmi
- Gemini diagnosis untuk result page
- Recovery plan 7 hari berbasis rule-based generator
- Gemini recovery narrative sebagai narasi pendamping
- Download audit card PNG
- Download recovery plan PNG
- Draft, result terbaru, dan checklist progress via localStorage

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Siapkan env backend:

```bash
cp apps/api/.env.example apps/api/.env
```

Isi `apps/api/.env`:

```env
PORT=8080
NODE_ENV=development
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGIN=http://localhost:3000,http://localhost:3001,http://localhost:5173
```

3. Siapkan env frontend:

```bash
cp apps/web/.env.example apps/web/.env
```

Isi `apps/web/.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

4. Jalankan backend dan frontend:

```bash
npm run dev:api
npm run dev:web
```

## Environment Variables

Backend (`apps/api/.env`):

- `PORT`: port API, default `8080`
- `NODE_ENV`: `development` atau `production`
- `GEMINI_API_KEY`: API key Gemini, hanya untuk backend
- `GEMINI_MODEL`: default `gemini-2.5-flash`
- `CORS_ORIGIN`: comma-separated frontend origins yang boleh mengakses API

Frontend (`apps/web/.env`):

- `VITE_API_BASE_URL`: origin backend API, contoh `http://localhost:8080`

Jangan taruh `GEMINI_API_KEY` di frontend. Frontend hanya membutuhkan `VITE_API_BASE_URL`.

## Commands

```bash
npm run dev:web
npm run dev:api
npm run typecheck
npm run build
npm run build:web
npm run build:api
npm run start:api
npm run preview:web
```

## API Endpoint

Health:

```http
GET /api/health
```

Check-up:

```http
POST /api/checkups
```

`POST /api/checkups` menerima payload check-up, membersihkan input, validasi Zod, menghitung scoring rule-based, membuat diagnosis Gemini/fallback, membuat recovery plan rule-based, dan membuat recovery narrative Gemini/fallback.

## Deploy Ringkas

Frontend static host:

- Root/project directory: `apps/web`
- Install command: `npm install`
- Build command dari root monorepo: `npm run build --workspace=web`
- Output directory: `apps/web/dist`
- Env production: `VITE_API_BASE_URL=https://domain-backend-production.com`

Backend Node host:

- Root/project directory: root monorepo atau `apps/api` sesuai platform
- Install command: `npm install`
- Build command dari root monorepo: `npm run build --workspace=api`
- Start command dari root monorepo: `npm run start --workspace=api`
- Env production:
  - `PORT`
  - `NODE_ENV=production`
  - `GEMINI_API_KEY`
  - `GEMINI_MODEL=gemini-2.5-flash`
  - `CORS_ORIGIN=https://domain-frontend-production.com`

Lihat [DEPLOYMENT.md](./DEPLOYMENT.md) untuk panduan deploy dan smoke test yang lebih rinci.

## Catatan MVP

- Auth, Firebase, dan Firestore belum dipakai.
- Tidak ada save guest endpoint atau history cloud.
- Gemini tidak menghitung skor.
- Skor dan recovery plan utama tetap rule-based.
- Download PNG berjalan tanpa login dan tanpa database.
