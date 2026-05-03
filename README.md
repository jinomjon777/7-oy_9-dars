# CRM Panel Backend — NestJS + TypeORM

O'quv markazi uchun to'liq CRM tizimi backend API.

## Texnologiyalar

- **NestJS** — Backend framework
- **TypeORM** — ORM (Object-Relational Mapping)
- **PostgreSQL** — Ma'lumotlar bazasi
- **Swagger** — API dokumentatsiyasi
- **Multer** — Fayl yuklash
- **class-validator** — DTO validatsiya

---

## O'rnatish va ishga tushirish

### 1. Talablar
- Node.js >= 18
- PostgreSQL >= 13

### 2. O'rnatish

```bash
cd crm-backend
npm install
```

### 3. .env fayl yaratish

```bash
cp .env.example .env
```

`.env` faylini o'zgartiring:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_DATABASE=crm_panel
PORT=3000
```

### 4. PostgreSQL bazasini yaratish

```sql
CREATE DATABASE crm_panel;
```

### 5. Ishga tushirish

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod
```

### 6. Swagger docs

```
http://localhost:3000/api/docs
```

---

## API Endpointlar

### 📊 Dashboard (Xisobot)
| Method | URL | Tavsif |
|--------|-----|--------|
| GET | `/api/v1/dashboard/stats` | Bosh sahifa statistikasi |

**Response:**
```json
{
  "totalStudents": 255,
  "activeStudents": 195,
  "leftThisMonth": 60,
  "totalTeachers": 10,
  "totalGroups": 26,
  "unresolvedInquiries": 5,
  "monthlyStats": [...]
}
```

---

### 👨‍🎓 O'quvchilar (`/api/v1/students`)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/v1/students` | Yangi o'quvchi qo'shish (multipart/form-data) |
| GET | `/api/v1/students` | Barcha o'quvchilar (pagination + search) |
| GET | `/api/v1/students/stats` | Statistika |
| GET | `/api/v1/students/monthly-stats` | Oylik grafik ma'lumotlari |
| GET | `/api/v1/students/:id` | Bitta o'quvchi |
| PATCH | `/api/v1/students/:id` | O'quvchini yangilash |
| PATCH | `/api/v1/students/:id/mark-left` | Tark etgan deb belgilash |
| DELETE | `/api/v1/students/:id` | O'quvchini o'chirish |

**Query params:** `?page=1&limit=10&search=Ibrohim`

**POST body (form-data):**
```
fullName: Muxamadaliyev Ibrohim
phoneNumber: +998900113861
direction: Matematika
parentName: Anvar Muxamadaliyev
parentPhone: +998900113862
groupId: 1
photo: [file upload]
```

---

### 👨‍🏫 O'qituvchilar (`/api/v1/teachers`)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/v1/teachers` | Yangi o'qituvchi (multipart/form-data) |
| GET | `/api/v1/teachers` | Barcha o'qituvchilar |
| GET | `/api/v1/teachers/count` | Soni |
| GET | `/api/v1/teachers/:id` | Bitta o'qituvchi |
| PATCH | `/api/v1/teachers/:id` | Yangilash |
| DELETE | `/api/v1/teachers/:id` | O'chirish |

---

### 🏫 Guruhlar (`/api/v1/groups`)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/v1/groups` | Yangi guruh |
| GET | `/api/v1/groups` | Barcha guruhlar |
| GET | `/api/v1/groups/count` | Guruhlar soni |
| GET | `/api/v1/groups/:id` | Bitta guruh |
| GET | `/api/v1/groups/:id/payment-status` | Guruh to'lov holati |
| PATCH | `/api/v1/groups/:id` | Yangilash |
| DELETE | `/api/v1/groups/:id` | O'chirish |

**POST body:**
```json
{
  "name": "Informatika guruh 1",
  "direction": "Informatika",
  "classDays": "DU-CHOR-JUMA",
  "classTime": "14:00-16:00",
  "teacherId": 1
}
```

---

### 💰 To'lovlar (`/api/v1/payments`)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/v1/payments` | To'lov qilish |
| GET | `/api/v1/payments` | Barcha to'lovlar |
| GET | `/api/v1/payments/this-month` | Shu oylik to'lovlar |
| GET | `/api/v1/payments/:id` | Bitta to'lov |
| PATCH | `/api/v1/payments/:id` | Yangilash |
| DELETE | `/api/v1/payments/:id` | O'chirish |

**POST body:**
```json
{
  "studentId": 1,
  "groupId": 1,
  "teacherId": 1,
  "direction": "Matematika",
  "amount": 500000,
  "paidDate": "2022-03-05"
}
```

---

### 📋 Davomat (`/api/v1/attendance`)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/v1/attendance` | Davomatni saqlash |
| GET | `/api/v1/attendance/group/:groupId?date=2022-03-07` | Guruh davomati |
| GET | `/api/v1/attendance/group/:groupId/history` | Davomat tarixi |
| GET | `/api/v1/attendance/group/:groupId/absent?date=...` | Kelmagan o'quvchilar |
| GET | `/api/v1/attendance/student/:studentId` | O'quvchi davomati |

**POST body:**
```json
{
  "groupId": 1,
  "date": "2022-03-07",
  "attendances": [
    { "studentId": 1, "isPresent": true },
    { "studentId": 2, "isPresent": false },
    { "studentId": 3, "isPresent": true }
  ]
}
```

---

### 📨 Murojatlar (`/api/v1/inquiries`)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | `/api/v1/inquiries` | Yangi murojat |
| GET | `/api/v1/inquiries` | Barcha murojatlar |
| GET | `/api/v1/inquiries/grouped` | Sana bo'yicha guruhlangan |
| GET | `/api/v1/inquiries/today` | Bugungi murojatlar |
| GET | `/api/v1/inquiries/unresolved-count` | Hal qilinmagan soni |
| GET | `/api/v1/inquiries/by-date?date=2022-03-26` | Sana bo'yicha |
| GET | `/api/v1/inquiries/:id` | Bitta murojat |
| PATCH | `/api/v1/inquiries/:id` | Yangilash |
| DELETE | `/api/v1/inquiries/:id` | O'chirish |

**POST body:**
```json
{
  "studentName": "Muxamadaliyev Ibrohim",
  "phoneNumber": "+998900113861",
  "note": "Lorem ipsum dolor sit amet...",
  "date": "2022-01-27"
}
```

---

## Ma'lumotlar bazasi sxemasi

```
students
├── id, fullName, phoneNumber, direction
├── parentName, parentPhone, photo
├── isActive, leftDate
└── groupId (FK → groups)

teachers
└── id, fullName, phoneNumber, photo, isActive

groups
├── id, name, direction, classDays, classTime
└── teacherId (FK → teachers)

payments
├── id, direction, amount, paidDate, isPaid
├── studentId (FK → students)
├── groupId (FK → groups)
└── teacherId (FK → teachers)

attendances
├── id, date, isPresent
├── studentId (FK → students)
└── groupId (FK → groups)

inquiries
└── id, studentName, phoneNumber, note, isResolved, date
```

---

## Xatoliklarni hal qilish

**Port band:** `PORT=3001 npm run start:dev`

**DB ulanmadi:** `.env` faylidagi ma'lumotlarni tekshiring

**TypeORM xatosi:** `synchronize: true` avtomatik jadval yaratadi

---

## Loyiha tuzilmasi

```
src/
├── config/
│   └── database.config.ts
├── modules/
│   ├── students/     (entity, dto, service, controller, module)
│   ├── teachers/     
│   ├── groups/       
│   ├── payments/     
│   ├── attendance/   
│   ├── inquiries/    
│   └── dashboard/    
├── app.module.ts
└── main.ts
```
