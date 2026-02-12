# API Manajemen Proyek

Sebuah API RESTful modern dan scalable untuk manajemen proyek yang dibangun dengan **NestJS**, **Prisma**, dan **PostgreSQL**. API ini mendemonstrasikan pola production-ready termasuk autentikasi JWT, kontrol akses berbasis peran, manajemen resource bersarang, dan dokumentasi API komprehensif dengan Swagger.

## 🎯 Ikhtisar

Proyek ini menampilkan sistem manajemen proyek lengkap dengan:
- Autentikasi dan registrasi pengguna
- Pembuatan dan manajemen proyek
- Pelacakan tugas dalam proyek
- Komentar pada tugas
- Dokumentasi API lengkap dengan Swagger/OpenAPI
- Pengujian E2E dengan perlindungan JWT
- Struktur kode production-ready

## ✨ Fitur-Fitur

- 🔐 **Autentikasi JWT** - Register/Login aman dengan autentikasi berbasis token
- 📁 **Manajemen Proyek** - Operasi CRUD lengkap untuk proyek
- ✅ **Manajemen Tugas** - Buat dan kelola tugas dalam proyek
- 💬 **Sistem Komentar** - Tambahkan komentar pada tugas untuk kolaborasi
- 🔒 **Rute Terlindungi** - JWT Guards pada semua endpoint terlindungi
- 🎨 **Swagger UI** - Dokumentasi API interaktif di `/api-docs`
- ✔️ **Validasi Input** - Validasi berbasis DTO dengan class-validator
- 🗄️ **PostgreSQL + Prisma** - ORM type-safe dengan manajemen database
- 🧪 **Tes E2E** - Suite pengujian komprehensif untuk semua endpoint
- 🔑 **Arsitektur Modular** - Organisasi modul berbasis fitur

---

## 🏗️ Arsitektur & Pola Modular

### Mengapa Menggunakan Pola Modular?

Proyek ini menggunakan **arsitektur modular berbasis fitur** di mana setiap domain bisnis (Auth, Users, Projects, Tasks, Comments) diorganisir sebagai modul terpisah. Berikut adalah keuntungan utamanya:

#### **1. Separation of Concerns (Pemisahan Tanggung Jawab)** ✨
Setiap modul merangkul fitur spesifik, membuat kode lebih mudah dipahami dan dirawat:
- `auth/` - Menangani semua logika autentikasi (login, register, token JWT)
- `projects/` - Mengelola operasi terkait proyek
- `tasks/` - Menangani manajemen dan pelacakan tugas
- `comments/` - Mengelola komentar dan diskusi
- `users/` - Manajemen data pengguna
- `prisma/` - Lapisan akses database bersama

**Keuntungan**: Ketika Anda perlu memperbaiki bug dalam autentikasi, Anda hanya perlu melihat modul `auth/`. Tidak perlu mencari melalui ratusan file!

#### **2. Skalabilitas** 🚀
- **Mudah diperluas**: Menambahkan fitur baru (misalnya, notifikasi, pembaruan real-time) hanya memerlukan pembuatan modul baru
- **Pengembangan independen**: Beberapa developer dapat bekerja pada modul berbeda secara bersamaan tanpa konflik
- **Konflik merge berkurang**: Perubahan dalam satu modul jarang mempengaruhi modul lain
- **Penggunaan kembali kode**: Fungsionalitas umum dapat dibagikan antar modul

**Contoh**: Ingin menambahkan sistem notifikasi? Cukup buat modul `notifications/`, inject `ProjectsService` dan `TasksService`, dan selesai!

#### **3. Testabilitas** 🧪
- Setiap modul dapat diuji secara independen
- Dependensi dapat dengan mudah di-mock untuk tes unit
- Tes E2E bekerja dengan setup modul lengkap
- Lebih mudah mengidentifikasi apa yang rusak dalam tes

#### **4. Performa** ⚡
- Lazy loading modul (opsional - modul dimuat saat dibutuhkan)
- Pemisahan kode yang lebih baik untuk build produksi
- Lebih mudah mengidentifikasi bottleneck performa (modul mana yang lambat?)
- Jejak memori berkurang per modul

#### **5. Kemudahan Perawatan** 🔧
- Batasan yang jelas antara fitur
- Onboarding developer baru lebih mudah
- Modul yang self-contained dapat dipindahkan ke paket terpisah
- Kompleksitas berkurang per modul

### Struktur Proyek

```
src/
├── app.controller.ts        # Kontroler utama aplikasi
├── app.module.ts            # Modul root (import semua modul fitur)
├── app.service.ts           # Layanan aplikasi global
├── main.ts                  # Entry point aplikasi dengan setup Swagger
│
├── auth/                    # 🔐 Modul Autentikasi
│   ├── auth.module.ts       # Definisi modul
│   ├── auth.controller.ts   # Endpoint login/register
│   ├── auth.service.ts      # Logika auth & pembuatan token JWT
│   ├── dto/                 # Data Transfer Objects
│   │   ├── create-user.dto.ts      # Validasi register
│   │   └── login-user.dto.ts       # Validasi login
│   ├── decorators/          # Dekorator kustom
│   │   └── get-user.decorator.ts   # Ekstrak user dari request
│   ├── jwt.guard.ts         # Guard autentikasi JWT
│   ├── jwt.strategy.ts      # Strategi JWT Passport
│   └── *.spec.ts            # Tes unit
│
├── users/                   # 👥 Modul Pengguna
│   ├── users.module.ts      # Definisi modul
│   ├── users.service.ts     # Logika bisnis pengguna
│   └── *.spec.ts            # Tes unit
│
├── projects/                # 📁 Modul Proyek
│   ├── projects.module.ts   # Definisi modul
│   ├── projects.controller.ts    # Endpoint
│   ├── projects.service.ts       # Logika bisnis
│   ├── dto/
│   │   ├── create-project.dto.ts
│   │   └── update-project.dto.ts
│   └── *.spec.ts
│
├── tasks/                   # ✅ Modul Tugas (bersarang di bawah proyek)
│   ├── tasks.module.ts      # Definisi modul
│   ├── tasks.controller.ts  # Endpoint: /projects/:projectId/tasks
│   ├── tasks.service.ts     # Logika bisnis
│   ├── dto/
│   │   ├── create-task.dto.ts
│   │   └── update-task.dto.ts
│   └── *.spec.ts
│
├── comments/                # �� Modul Komentar (bersarang di bawah tugas)
│   ├── comments.module.ts   # Definisi modul
│   ├── comments.controller.ts   # Endpoint: /projects/:projectId/tasks/:taskId/comments
│   ├── comments.service.ts      # Logika bisnis
│   ├── dto/
│   │   ├── create-comment.dto.ts
│   │   └── update-comment.dto.ts
│   └── *.spec.ts
│
└── prisma/                  # 🗄️ Modul Database (Bersama)
    ├── prisma.module.ts     # Menyediakan PrismaService secara global
    ├── prisma.service.ts    # Wrapper klien database
    └── *.spec.ts

prisma/
├── schema.prisma            # Definisi skema database
│   ├── Model User
│   ├── Model Project
│   ├── Model Task
│   └── Model Comment
└── migrations/              # Riwayat migrasi database

test/
├── setup.ts                 # Setup tes E2E & utilitas bersama
├── 02-auth.e2e-spec.ts      # Tes endpoint autentikasi
├── 03-projects.e2e-spec.ts  # Tes CRUD proyek
├── 04-tasks.e2e-spec.ts     # Tes CRUD tugas
└── 05-comments.e2e-spec.ts  # Tes CRUD komentar
```

### Diagram Dependensi Modul

```
┌─────────────────────────────────────────────────────────────┐
│                    AppModule (Root)                          │
├─────────────────────────────────────────────────────────────┤
│ ├─ PrismaModule (Lapisan Database Bersama)                  │
│ │  └─ Menyediakan: PrismaService ke semua modul             │
│ │                                                            │
│ ├─ AuthModule                                               │
│ │  ├─ Bergantung pada: UsersModule, JwtModule, PassportModule
│ │  └─ Menyediakan: Autentikasi JWT untuk modul lain        │
│ │                                                            │
│ ├─ UsersModule                                              │
│ │  ├─ Bergantung pada: PrismaModule                        │
│ │  └─ Menyediakan: Manajemen pengguna ke AuthModule        │
│ │                                                            │
│ ├─ ProjectsModule                                           │
│ │  ├─ Bergantung pada: PrismaModule, JwtGuard              │
│ │  └─ Export: ProjectsService (digunakan oleh TasksModule) │
│ │                                                            │
│ ├─ TasksModule                                              │
│ │  ├─ Bergantung pada: PrismaModule, JwtGuard              │
│ │  ├─ Import: ProjectsModule                               │
│ │  └─ Export: TasksService (digunakan oleh CommentsModule) │
│ │                                                            │
│ └─ CommentsModule                                           │
│    ├─ Bergantung pada: PrismaModule, JwtGuard              │
│    └─ Import: TasksModule, ProjectsModule                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Stack Teknologi

| Komponen | Teknologi | Tujuan |
|----------|-----------|--------|
| **Framework** | NestJS v11+ | Framework backend Node.js modern dengan dependency injection |
| **Bahasa** | TypeScript | Pengembangan JavaScript yang type-safe |
| **Database** | PostgreSQL | Database relasional yang dapat diandalkan dengan ACID compliance |
| **ORM** | Prisma | Akses database type-safe dengan klien yang auto-generated |
| **Auth** | JWT + Passport | Autentikasi berbasis token standar industri |
| **Validasi** | class-validator + class-transformer | Validasi DTO dan request |
| **Keamanan** | bcrypt | Hashing dan salting password |
| **Dokumentasi API** | Swagger/OpenAPI | Dokumentasi API interaktif |
| **Testing** | Jest + Supertest | Framework pengujian unit dan E2E |
| **Dev Tools** | ESLint + Prettier | Linting kode dan formatting |

---

## 📋 Prasyarat

- **Node.js** v18 atau lebih tinggi
- **npm** atau **yarn** package manager
- **PostgreSQL** v12 atau lebih tinggi (lokal atau remote)
- **Git** untuk version control

---

## 🚀 Instalasi & Setup

### Langkah 1: Clone Repository
```bash
git clone <repository-url>
cd project-management-api
```

### Langkah 2: Install Dependensi
```bash
npm install
```

### Langkah 3: Buat File Environment
```bash
cp .env.example .env
```

### Langkah 4: Konfigurasi Variabel Environment
Edit file `.env`:
```env
# Konfigurasi Database
DATABASE_URL="postgresql://username:password@localhost:5432/project_management_db"

# Konfigurasi JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Konfigurasi Server
PORT=3000
NODE_ENV=development
```

**⚠️ Penting**: Ubah `JWT_SECRET` ke nilai yang kuat dan acak di production!

### Langkah 5: Jalankan Database Migrations
```bash
# Buat tabel dan skema
npx prisma migrate dev --name init

# Atau reset database (menghapus semua data)
npx prisma migrate reset
```

### Langkah 6: (Opsional) Seed Database
```bash
# Tambahkan data contoh
npx prisma db seed
```

---

## 🏃 Menjalankan Aplikasi

### Mode Pengembangan (dengan hot-reload)
```bash
npm run start:dev
```
- API tersedia di: `http://localhost:3000`
- Swagger UI tersedia di: `http://localhost:3000/api-docs`

### Mode Produksi
```bash
npm run build
npm run start:prod
```

### Mode Debug
```bash
npm run start:debug
```

---

## 📚 Endpoint API

### Rute Autentikasi

| Method | Endpoint | Deskripsi | Auth Diperlukan | Body |
|--------|----------|-----------|------------------|------|
| POST | `/auth/register` | Daftarkan pengguna baru | ❌ Tidak | `{ name, email, password }` |
| POST | `/auth/login` | Login pengguna & dapatkan JWT | ❌ Tidak | `{ email, password }` |

### Rute Proyek

| Method | Endpoint | Deskripsi | Auth | Body |
|--------|----------|-----------|------|------|
| POST | `/projects` | Buat proyek baru | ✅ Ya | `{ title, description? }` |
| GET | `/projects` | Dapatkan semua proyek pengguna | ✅ Ya | - |
| GET | `/projects/:id` | Dapatkan proyek spesifik | ✅ Ya | - |
| PATCH | `/projects/:id` | Update proyek | ✅ Ya | `{ title?, description? }` |
| DELETE | `/projects/:id` | Hapus proyek | ✅ Ya | - |

### Rute Tugas

| Method | Endpoint | Deskripsi | Auth | Body |
|--------|----------|-----------|------|------|
| POST | `/projects/:projectId/tasks` | Buat tugas | ✅ Ya | `{ title, status? }` |
| GET | `/projects/:projectId/tasks` | Dapatkan semua tugas | ✅ Ya | - |
| GET | `/projects/:projectId/tasks/:id` | Dapatkan tugas spesifik | ✅ Ya | - |
| PATCH | `/projects/:projectId/tasks/:id` | Update tugas | ✅ Ya | `{ title?, status? }` |
| DELETE | `/projects/:projectId/tasks/:id` | Hapus tugas | ✅ Ya | - |

### Rute Komentar

| Method | Endpoint | Deskripsi | Auth | Body |
|--------|----------|-----------|------|------|
| POST | `/projects/:projectId/tasks/:taskId/comments` | Buat komentar | ✅ Ya | `{ content }` |
| GET | `/projects/:projectId/tasks/:taskId/comments` | Dapatkan semua komentar | ✅ Ya | - |
| GET | `/projects/:projectId/tasks/:taskId/comments/:id` | Dapatkan komentar spesifik | ✅ Ya | - |
| PATCH | `/projects/:projectId/tasks/:taskId/comments/:id` | Update komentar | ✅ Ya | `{ content? }` |
| DELETE | `/projects/:projectId/tasks/:taskId/comments/:id` | Hapus komentar | ✅ Ya | - |

---

## 🧪 Testing API dengan Swagger

### Akses Swagger UI
1. Jalankan aplikasi: `npm run start:dev`
2. Buka browser: `http://localhost:3000/api-docs`

### Testing Endpoint Terlindungi

1. **Register & Login** via Swagger:
   - Buka `/auth/register` → Klik "Try it out"
   - Isi `name`, `email`, `password`
   - Execute dan copy token JWT dari response

2. **Authorize di Swagger**:
   - Klik tombol "Authorize" (ikon 🔒, kanan atas)
   - Paste token dengan format: `Bearer <your-token>`
   - Klik "Authorize" → "Close"

3. **Test Endpoint Terlindungi**:
   - Sekarang Anda dapat test endpoint `/projects`, `/tasks`, `/comments`
   - Token akan otomatis dikirim di header `Authorization`

---

## 💻 Contoh Penggunaan API (cURL)

### Register Pengguna
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

### Login Pengguna
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
# Response: { "access_token": "eyJhbGc..." }
```

### Buat Proyek (dengan JWT)
```bash
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGc..." \
  -d '{
    "title": "My Awesome Project",
    "description": "A project management system"
  }'
```

### Buat Tugas dalam Proyek
```bash
curl -X POST http://localhost:3000/projects/{projectId}/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGc..." \
  -d '{
    "title": "Implement authentication",
    "status": "IN_PROGRESS"
  }'
```

### Tambah Komentar pada Tugas
```bash
curl -X POST http://localhost:3000/projects/{projectId}/tasks/{taskId}/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGc..." \
  -d '{
    "content": "Great progress on this task!"
  }'
```

---

## 🧪 Testing

### Jalankan Tes E2E
```bash
# Semua tes
npm run test:e2e

# Dengan coverage
npm run test:e2e -- --coverage

# Watch mode
npm run test:e2e -- --watch
```

### Jalankan Tes Unit
```bash
# Semua tes
npm run test

# Watch mode
npm run test -- --watch

# Laporan coverage
npm run test:cov
```

### Struktur Test
```
test/
├── setup.ts                 # Setup tes E2E: inisialisasi app, registrasi pengguna
├── 02-auth.e2e-spec.ts      # Tes: register, login, token JWT
├── 03-projects.e2e-spec.ts  # Tes: CRUD proyek
├── 04-tasks.e2e-spec.ts     # Tes: CRUD tugas
└── 05-comments.e2e-spec.ts  # Tes: CRUD komentar
```

---

## 🗄️ Skema Database

### Model User
```prisma
model User {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  password  String   (hashed dengan bcrypt)
  projects  Project[]
  createdAt DateTime @default(now())
}
```

### Model Project
```prisma
model Project {
  id          String   @id @default(cuid())
  title       String
  description String?
  userId      String   (FK ke User)
  user        User     @relation(fields: [userId])
  tasks       Task[]
  createdAt   DateTime @default(now())
}
```

### Model Task
```prisma
model Task {
  id        String   @id @default(cuid())
  title     String
  status    TaskStatus (enum: TODO, IN_PROGRESS, DONE)
  projectId String   (FK ke Project)
  project   Project  @relation(fields: [projectId])
  comments  Comment[]
  createdAt DateTime @default(now())
}
```

### Model Comment
```prisma
model Comment {
  id        String   @id @default(cuid())
  content   String
  taskId    String   (FK ke Task)
  task      Task     @relation(fields: [taskId])
  userId    String   (FK ke User)
  user      User     @relation(fields: [userId])
  createdAt DateTime @default(now())
}
```

Lihat `prisma/schema.prisma` untuk detail skema lengkap.

---

## 🛠️ Perintah Database

```bash
# Generate Prisma Client (biasanya dilakukan secara otomatis)
npx prisma generate

# Jalankan migrasi yang tertunda
npx prisma migrate dev

# Reset database (⚠️ menghapus semua data)
npx prisma migrate reset

# Buat migrasi baru
npx prisma migrate dev --name add_feature_name

# Lihat database dengan GUI
npx prisma studio
```

---

## 📝 Perintah Pengembangan

```bash
# Format kode dengan Prettier
npm run format

# Lint kode dengan ESLint
npm run lint

# Perbaiki kesalahan linting
npm run lint -- --fix

# Build untuk produksi
npm run build

# Jalankan server produksi
npm run start:prod
```

---

## 🔐 Best Practices Keamanan

1. **Variabel Environment**: Jangan pernah commit file `.env` dengan secret
2. **JWT Secret**: Gunakan secret yang kuat dan acak (minimum 32 karakter)
3. **Hashing Password**: Selalu gunakan bcrypt untuk penyimpanan password
4. **CORS**: Dikonfigurasi untuk mengizinkan request (sesuaikan untuk produksi)
5. **Validasi Input**: Semua input divalidasi melalui DTO
6. **Error Handling**: Error yang sensitive tidak expose ke client

---

## 📚 Konsep Kunci yang Dijelaskan

### Keuntungan Pola Modular
- **Isolasi Fitur**: Setiap fitur di folder sendiri
- **Dependensi Jelas**: Mudah melihat apa yang bergantung pada apa
- **Testing Mudah**: Mock modul entier untuk testing
- **Scaling Mudah**: Tambah fitur baru tanpa mempengaruhi yang ada

### Mengapa Modular daripada Monolithic?
```
❌ Monolithic:  Semua kode di satu folder → Sulit menemukan hal, merge conflicts
✅ Modular:     Diorganisir per fitur → Mudah navigasi, pengembangan independen
```

### Alur JWT
```
1. Pengguna register/login
2. Server menghasilkan token JWT
3. Client menyimpan token
4. Client mengirim token di header Authorization
5. Server memvalidasi token
6. Jika valid, izinkan akses ke rute terlindungi
```

---

## 🤝 Berkontribusi

1. Buat feature branch: `git checkout -b feature/your-feature`
2. Commit perubahan: `git commit -m 'Add your feature'`
3. Push ke branch: `git push origin feature/your-feature`
4. Buka Pull Request

---

## 📄 Lisensi

Proyek ini memiliki lisensi [MIT](LICENSE).

---