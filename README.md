# Store Rating System

A full-stack web application built for the Roxiler Systems coding challenge. This platform allows users to explore and rate stores, while providing specialized dashboards for Administrators and Store Owners.

## 🚀 Features

### 🔐 Multi-Role Authentication
- **System Administrator:** Can manage all users and stores, and view platform-wide statistics.
- **Normal User:** Can sign up, search for stores, and submit/update ratings (1-5 stars).
- **Store Owner:** Can view performance metrics and a log of users who rated their store.

### 🎨 Premium UI/UX
- Modern **Glassmorphic** design with smooth transitions.
- Responsive layout for mobile and desktop.
- Interactive star rating component.
- Advanced data tables with sorting, searching, and filtering.

### 🏗️ Modern Architecture
- **MVC Architecture:** Clean separation of concerns with a dedicated Service Layer.
- **Backend:** Node.js, Express.js, Prisma ORM, JWT, Bcrypt.
- **Frontend:** React.js, Vite, Lucide Icons, Axios.
- **Database:** PostgreSQL.

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- PostgreSQL instance running

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Roxiler_Systems
```

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/store_rating_db?schema=public"
   JWT_SECRET="your_secret_key"
   PORT=5000
   ```
4. Setup Database:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```
5. Seed Admin User:
   ```bash
   node prisma/seed.js
   ```

### 3. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## 🏃‍♂️ Running the Application

Open two separate terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 🔑 Default Credentials

### Administrator
- **Email:** `admin@roxiler.com`
- **Password:** `Admin@123`

---

## 📋 Form Validations
- **Name:** 20 to 60 characters.
- **Address:** Maximum 400 characters.
- **Password:** 8-16 characters, must include at least one uppercase letter and one special character.
- **Email:** Standard email format validation.

---

## 📁 Project Structure
```
├── backend
│   ├── prisma/            # Database schema & migrations
│   └── src/
│       ├── controllers/   # Route handlers
│       ├── services/      # Business logic (Refactored layer)
│       ├── routes/        # API definitions
│       ├── middlewares/   # Auth & Validation
│       └── utils/         # Helper functions
└── frontend
    └── src/
        ├── components/    # Reusable UI components
        ├── context/       # Auth state management
        ├── pages/         # Full page views
        └── utils/         # API (Axios) configuration
```
