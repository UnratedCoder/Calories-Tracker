# Calories Tracker 🏋️‍♂️🥗💧

A full-stack, highly interactive, and beautifully animated **Calories Tracker** dashboard built with the **MERN** philosophy using **Next.js 16 (App Router)**, **TypeScript**, **Prisma ORM (v6)**, and **MongoDB**. 

The design is engineered from the ground up to match premium glassmorphic dashboard aesthetics, complete with smooth animations, custom SVG-based interactive charts, and secure cookie-based authentication.

---

## 🚀 Key Features

*   **🔒 Secure Session Authentication**: Custom JSON Web Token (JWT) system with cookie storage and password hashing via `bcryptjs`.
*   **📊 Dynamic Metric Summaries**: Instant calculation of calories consumed, calories burned, net calories, and percentage progress toward daily calorie goals (complete with animated progress bars).
*   **📈 Double Bar & Line Chart (Calories Overview)**: Dynamic custom SVG-based weekly chart comparing calories consumed (purple bars) and burned (orange bars) alongside target calorie thresholds (dashed goal line).
*   **🍩 Macronutrient Donut Chart**: Hover-responsive concentric SVG ring charting Carb (45%), Protein (30%), and Fat (25%) gram counts and energy contributions.
*   **💧 Droplet Hydration Log**: Interactive droplet logger supporting quick additions (+250ml, +500ml, +1L) and wave progress fills.
*   **📉 Weight Progression Chart**: Custom line chart graphing weigh-ins over a 30-day timeline with floating tooltips.
*   **🍽️ Quick Logs & Modals**: Inline lists for recent meals and activities, each integrated with forms to add/delete logs in real time.
*   **🕒 Live Clock & Daily Streak**: Animated ticking calendar clock and streak counter displaying consecutive logging progress.
*   **🌓 Bespoke Glassmorphic Styling**: Custom theme utility variables in `src/app/globals.css` that support instant light/dark mode switching.

---

## 🛠️ Technology Stack

*   **Frontend**: Next.js 16 (React 19), TypeScript, Framer Motion (micro-animations), Lucide React (icons).
*   **Backend**: Next.js Route Handlers (Node.js runtime environment).
*   **Database ORM**: Prisma Client (v6) targeting MongoDB Atlas.
*   **Styling**: Bespoke Vanilla CSS (variables, glassmorphic layout rules, grid structures).

---

## 📂 Project Structure

```text
calories-tracker/
├── prisma/
│   ├── schema.prisma        # Prisma database schemas
│   └── seed.js              # Database seed script for mock data
├── public/
│   └── illustration.png     # Login panel illustration asset
├── src/
│   ├── app/
│   │   ├── api/             # Backend API endpoint route handlers
│   │   │   ├── auth/        # Register, Login, Logout, Session endpoints
│   │   │   ├── meals/       # CRUD operations for meal logs
│   │   │   ├── activities/  # CRUD operations for activities/workouts
│   │   │   ├── water/       # Logs for hydration
│   │   │   ├── weight/      # Logs for weigh-ins
│   │   │   ├── user/settings# Target goal updates
│   │   │   └── dashboard/   # Dashboard aggregated calculations
│   │   ├── login/           # Auth login/signup page panel
│   │   ├── dashboard/       # Main App views and settings panel
│   │   ├── globals.css      # Custom stylesheet themes and base rules
│   │   ├── layout.tsx       # Next.js layout structure with AppContext
│   │   └── page.tsx         # Route router/switcher
│   ├── components/          # Reusable React components
│   │   ├── Sidebar.tsx      # Sidebar navigation
│   │   ├── Header.tsx       # Search bar, notifications, theme switch
│   │   ├── MetricCard.tsx   # Display card with progress values
│   │   ├── NutrientDonut.tsx# SVG-based macronutrient donut ring
│   │   ├── CaloriesChart.tsx# SVG-based double-bar calorie timeline
│   │   ├── WeightChart.tsx  # SVG-based weight progression line graph
│   │   ├── WaterTracker.tsx # Interactive water logging drops
│   │   ├── RecentMeals.tsx  # Meals scrollable list and add modal
│   │   ├── RecentActivities.tsx # Workouts scrollable list and add modal
│   │   └── QuickActions.tsx # Action shortcuts panel
│   ├── context/
│   │   └── AppContext.tsx   # Global theme & user contexts provider
│   └── lib/
│       ├── auth.ts          # Authentication session cookie utilities
│       └── prisma.ts        # Prisma Client singleton instantiation
├── .env                     # Database configurations (ignored in git)
└── package.json             # NPM package scripts & dependencies
```

---

## ⚙️ Installation & Running Guide

### 1. Clone & Install Dependencies
Ensure you have Node.js installed (v18+ recommended). Run inside the project directory:
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the root of the project:
```env
DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/calories_tracker?retryWrites=true&w=majority"
JWT_SECRET="any_secure_random_string_key"
```

### 3. Push Database Schema & Seed Data
Generate the Prisma client, upload collections schemas to your MongoDB Atlas cluster, and seed target data:
```bash
# Generate Prisma Client structures
npx prisma generate

# Push collection structures to MongoDB
npx prisma db push

# Seed initial logs for user Alex Smith
node prisma/seed.js
```

### 4. Run Development Server
Start the Next.js development engine:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You can log in using:
*   **Email**: `alex@example.com`
*   **Password**: `password123`
