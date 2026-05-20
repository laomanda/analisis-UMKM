# Deploy WarasUsaha

WarasUsaha dipisah menjadi frontend static app dan backend Node/Fastify API. Frontend dan backend boleh berada di platform berbeda.

## Frontend

Gunakan Vercel, Netlify, static hosting, atau platform sejenis.

- Project/root: `apps/web`
- Install command: `npm install`
- Build command dari root monorepo: `npm run build --workspace=web`
- Output directory: `apps/web/dist`
- Production env:

```env
VITE_API_BASE_URL=https://domain-backend-production.com
```

Pastikan value `VITE_API_BASE_URL` adalah origin backend, bukan path `/api`.

## Backend

Gunakan Render, Railway, Fly.io, VPS, atau hosting Node sejenis.

- Project/root: root monorepo atau `apps/api` sesuai kebutuhan platform
- Install command: `npm install`
- Build command dari root monorepo: `npm run build --workspace=api`
- Start command dari root monorepo: `npm run start --workspace=api`
- Production env:

```env
PORT=8080
NODE_ENV=production
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGIN=https://domain-frontend-production.com
```

`GEMINI_API_KEY` hanya boleh disimpan di backend environment. Jangan membuat env Gemini di frontend.

## CORS

Backend membaca `CORS_ORIGIN` sebagai comma-separated list.

Contoh satu domain:

```env
CORS_ORIGIN=https://warasusaha.example.com
```

Contoh beberapa domain:

```env
CORS_ORIGIN=https://warasusaha.example.com,https://preview-warasusaha.example.com
```

Local origins umum (`localhost:3000`, `localhost:3001`, `localhost:5173`) sudah disiapkan untuk development.

## Smoke Test Production

1. Buka backend health:

```http
GET https://domain-backend-production.com/api/health
```

Expected: `success: true`.

2. Test check-up:

```http
POST https://domain-backend-production.com/api/checkups
Content-Type: application/json
```

Body:

```json
{
  "businessName": "Warung Bu Sari",
  "businessType": "makanan_minuman",
  "salesChannels": ["offline", "whatsapp"],
  "weeklySalesCondition": "biasa",
  "weeklyRevenue": 1000000,
  "weeklyCost": 750000,
  "moneySeparation": "kadang",
  "bestSellingProduct": "Es kopi susu",
  "slowMovingStock": "sedikit",
  "complaintLevel": "sedikit",
  "repeatCustomer": "kadang",
  "promoUsage": "sering",
  "mainProblem": "promo"
}
```

Expected:

- HTTP 201
- `success: true`
- `data.scoringResult` tersedia
- `data.aiDiagnosis` tersedia
- `data.recoveryPlan.days.length` adalah `7`
- `data.recoveryNarrative` tersedia

3. Buka frontend production, isi check-up, submit, lalu pastikan:

- Result page tampil
- Recovery page tampil
- Download audit PNG berhasil
- Download recovery PNG berhasil

## Troubleshooting

- Jika frontend gagal submit karena CORS, pastikan domain frontend ada di `CORS_ORIGIN` backend.
- Jika hasil AI `generatedBy` menjadi `fallback`, pastikan `GEMINI_API_KEY` valid dan backend bisa mengakses Gemini API.
- Jika frontend mengarah ke `localhost` di production, pastikan `VITE_API_BASE_URL` production sudah di-set sebelum build.
- Jika port backend bentrok di local, cari proses dengan `netstat -ano | findstr :8080`, lalu matikan PID yang sedang `LISTENING`.

## Security Notes

- Jangan commit file `.env`.
- Jangan taruh secret backend di env frontend.
- Gemini tidak menghitung skor.
- Skor dan recovery plan utama tetap rule-based.
- Auth, Firebase, Firestore, save guest endpoint, dan history cloud belum aktif di MVP ini.
