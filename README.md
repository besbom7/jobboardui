# Job Board UI

Next.js frontend สำหรับระบบ Job Board แสดงรายการตำแหน่งงาน ค้นหา กรองตาม department/type และดูรายละเอียดงาน

## Tech Stack

- **Framework:** Next.js 16
- **UI:** React 19, Bootstrap 5
- **Language:** TypeScript 5

## Requirements

- Node.js >= 18.18.0
- npm >= 9

## Getting Started

1. Clone repository

```bash
git clone <repository-url>
cd jobboardui
```

2. ติดตั้ง dependencies

```bash
npm install
```

3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local` ที่ root ของ project:

```env
# .env.local สำหรับทดสอบเท่านั้น (DO NOT use in production)
NEXT_PUBLIC_BASE_API_URL=http://localhost:5167
```

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_BASE_API_URL` | Base URL ของ Backend API | `http://localhost:5167` |

> **หมายเหตุ:** ตัวแปรที่ขึ้นต้นด้วย `NEXT_PUBLIC_` จะถูก expose ไปยัง client bundle ดังนั้นไม่ควรใส่ secret ไว้ใน field นี้

4. รัน Development Server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | รัน development server |
| `npm run build` | Build สำหรับ production |
| `npm run start` | รัน production server |
| `npm run lint` | ตรวจสอบ code ด้วย ESLint |

## Project Structure

```
app/
├── components/       # UI Components (Navbar, JobCard, JobFilters, etc.)
├── contexts/         # React Context (Loading state)
├── jobs/[id]/        # Job detail page (dynamic route)
├── services/         # API service layer
├── types/            # TypeScript type definitions
├── layout.tsx        # Root layout
├── page.tsx          # Home page
└── globals.css       # Global styles
```

## Backend API

Project นี้ต้องการ Backend API ที่รันอยู่ตาม URL ที่กำหนดใน `NEXT_PUBLIC_BASE_API_URL`

Endpoints ที่ใช้:
- `GET /api/jobs` — รายการงานทั้งหมด (รองรับ query: `search`, `department`, `type`)
- `GET /api/jobs/:id` — รายละเอียดงานตาม ID
- `GET /api/jobs/departments` — รายชื่อ department ทั้งหมด
