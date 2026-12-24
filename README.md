# AB Tours And Travels — Web Application

A premium, full-stack, production-ready travel agency booking portal designed for **AB Tours And Travels**.

---

## 🛠️ Tech Stack & Key Features
- **Frontend**: React 18 (Vite) + CSS Variables design system + Animations
- **Backend**: Node.js + Express + Winston logging
- **Database**: MySQL + Sequelize ORM
- **Authentication**: JWT token storage + bcrypt security
- **Payment**: Razorpay (UPI, GPay, PhonePe, Paytm, BHIM, QR code, Card)
- **Features**:
  - Distance & price calculator widget
  - Interactive booking workflow with invoice PDF creation (PDFKit)
  - Admin panel (add vehicles, edit parameters, roster drivers, export Excel sheets)
  - Floating WhatsApp chat button + contact triggers

---

## 📂 Project Architecture
```
ab-tours-and-travels/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Headers, footers, booking forms, price calculators
│   │   ├── pages/          # Home, services catalogs, dashboards, checkouts
│   │   ├── styles/         # Global themes, animations
│   │   └── router.jsx      # Navigation map
├── server/                 # Express backend API
│   ├── config/             # DB & payment configurations
│   ├── controllers/        # Logical controllers
│   ├── models/             # Database ORM models
│   ├── routes/             # API endpoint maps
│   ├── seeders/            # Database mock content
│   └── services/           # Nodemailer, Razorpay, PDFKit services
├── database/
│   └── schema.sql          # Raw SQL schema backup
└── docs/
    └── DEPLOYMENT.md       # Full production guide
```

---

## 🚀 Running Locally

### 1. Prerequisites
- Install **Node.js** (v18+)
- Install **MySQL Server** and make sure it is running.

### 2. Configuration Setup
Create a `.env` file in the root directory by duplicating `.env.example` and filling in your credentials:
```bash
cp .env.example .env
```
Make sure to fill in:
- `DB_USER` and `DB_PASSWORD` for MySQL.
- SMTP credentials for emails.
- Razorpay test keys for payments.

### 3. Install Dependencies
Run the installation script to build both directories:
```bash
npm run install:all
```

### 4. Database Setup & Seeding
Initialize database schemas and mock contents (admin, fleet, FAQs):
```bash
npm run seed
```

### 5. Start Development Servers
Run client and server concurrently:
```bash
npm run dev
```
- Frontend will launch at: `http://localhost:5173`
- Backend will launch at: `http://localhost:5000`

---

## 🔑 Default Seed Credentials
- **Admin Portal**:
  - Email: `admin@abtours.com`
  - Password: `admin123`
- **Customer Portal**:
  - Email: `customer@gmail.com`
  - Password: `user123`
