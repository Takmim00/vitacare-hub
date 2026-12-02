<div align="center">

# VitaCare Hub — Smart Healthcare & Doctor Appointment Platform

**An all-in-one AI-powered healthcare web application built with Next.js 15, MongoDB, NextAuth, Tailwind CSS v4, and Google Gemini AI.**

![Next.js](https://img.shields.io/badge/Next.js_15-0D0D0D?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React_19-243B42?style=for-the-badge&logo=react&logoColor=C5DEE6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-243B42?style=for-the-badge&logo=tailwindcss&logoColor=C5DEE6)
![MongoDB](https://img.shields.io/badge/MongoDB-243B42?style=for-the-badge&logo=mongodb&logoColor=C5DEE6)
![Google Gemini](https://img.shields.io/badge/Google_Gemini_AI-243B42?style=for-the-badge&logo=googlegemini&logoColor=C5DEE6)

<br />

<img src="./public/banners/vitacare-banner-1-hero-responsive.png" alt="VitaCare Hub — Desktop and Mobile Responsive Showcase" width="100%" />

</div>

---

## Platform Showcase

<div align="center">
  <img src="./public/banners/vitacare-banner-2-multipage-showcase.png" alt="VitaCare Hub — Specialists, Ask-Med AI & Healthcare Platform Showcase" width="100%" />
</div>

---

## Key Features

- **Role-Based Authentication & Security**  
  Secure sign-in & registration powered by **NextAuth.js** (Credentials + Google OAuth with automatic MongoDB sync), protected middleware routing, admin-guarded API endpoints, and in-profile **Password Update** support.
- **Verified Specialist Directory & Instant Booking**  
  Filter board-certified doctors by specialty, hospital, location, and gender, view dedicated specialist profiles with auto-filled booking forms, and track/cancel appointments from the personal dashboard.
- **Ask-Med AI Health Assistant (Google Gemini AI)**  
  24/7 conversational AI assistant with starter clinical prompts, markdown-formatted responses, and support for both Google AI Studio (`AIza`) and Vertex AI Express (`AQ.`) keys.
- **24/7 Emergency Ambulance Dispatch**  
  Browse ICU, AC, and life-support ambulances by area with transparent per-trip pricing, instant booking modal, direct emergency call actions, and live booking tracking.
- **Community Blood Bank & Donor Network**  
  Post urgent blood requests with blood group, units needed, hospital, and urgency level, filter active requests by blood group, and register as a verified donor.
- **Role-Based Workspaces (Patient · Doctor · Admin)**  
  - **Patient:** Track doctor appointments, ambulance bookings, and posted blood requests; cancel pending bookings; manage profile & password.
  - **Doctor:** Review incoming pending appointments, mark consultations complete, and view completed consultation history.
  - **Admin:** Add/Edit/Delete doctors, manage user roles (`Patient`, `Doctor`, `Admin`), and add ambulances to the 24/7 fleet.
- **Verified Patient Reviews & Editorial UI/UX**  
  Interactive testimonial carousel connected to MongoDB, frosted-glass sticky navigation, smooth loading skeletons, custom brand icon, and a cohesive editorial design system (`#243B42` Deep Teal-Slate + `#C5DEE6` Soft Ice Blue).

---

## Demo Test Credentials

Use these demo accounts on `/login` to test each role-based dashboard:

| Role | Email | Password | Dashboard Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@vitacarehub.com` | `Admin@123` | Full platform overview, Add/Edit/Delete Doctors, Manage Users, Add Ambulance, Appointments |
| **Doctor** | `doctor@vitacarehub.com` | `Doctor@123` | Pending Appointments queue, Complete/Cancel consultations, Completed History |
| **Patient (User)** | `patient@vitacarehub.com` | `Patient@123` | Book Doctors, Book Ambulances, Post Blood Requests, My Bookings, Profile & Password Update |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router & Turbopack), React 19, Tailwind CSS v4, Radix UI / Shadcn UI, Lucide Icons, Swiper |
| **State & Forms** | TanStack React Query v5, React Hook Form, Zod, Axios, React Hot Toast |
| **Backend & API** | Next.js Route Handlers (`src/app/api/*`), NextAuth.js v4 |
| **Database** | MongoDB Atlas with Mongoose ODM (serverless-safe connection caching) |
| **AI Integration** | Google Gemini API (`gemini-2.5-flash` / `gemini-2.0-flash`) |
| **Deployment** | Vercel |

---

## Project Structure

```text
src/
├── app/
│   ├── (app)/                 # Public routes (Home, All Doctors, Booking, Ambulance, Blood, Ask-Med, About, Contact, Login, Register, User Profile)
│   ├── api/                   # REST & auth API routes (appointments, ambulanceBookings, addDoctor, deleteDoctor, allBloodPosts, ask-med, changePassword, etc.)
│   ├── dashboard/             # Protected role-based workspaces (Overview, User, Doctor, Admin)
│   ├── icon.svg               # Custom VitaCare Hub vector favicon
│   └── not-found.js           # Custom 404 page
├── components/                # Modular UI & feature components (Navbar, Banner, Stat, OurServices, WhyChooseUs, TopRatedDoctors, FaqSection, ReviewAndRating, Footer, etc.)
├── lib/                       # Serverless MongoDB connection helper & utilities
└── schemas/                   # Mongoose schemas (User, Doctor, Appointment, Ambulance, AmbulanceBooking, Blood, BloodDonation, Review)
```

---

## Local Setup

### 1. Clone & Install

```bash
git clone https://github.com/Takmim00/vitacare-hub.git
cd vitacare-hub
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret

DB_USERNAME=your_mongodb_username
DB_PASSWORD=your_mongodb_password
MONGO_URI="mongodb+srv://<db_username>:<db_password>@your-cluster.mongodb.net/VITACARE_HUB_DB?retryWrites=true&w=majority"

GEMINI_API_KEY=your_gemini_api_key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment (Vercel)

1. Push the repository to GitHub and import it into **Vercel**.
2. Add all environment variables from `.env.local` in **Vercel Project Settings → Environment Variables** (set `NEXTAUTH_URL` to your production domain, e.g., `https://vitacare-hub.vercel.app`).
3. Add your production callback URL (`https://your-domain.vercel.app/api/auth/callback/google`) to **Google Cloud Console → OAuth 2.0 Credentials → Authorized redirect URIs**.

---

<div align="center">
  Crafted with care by <strong>VitaCare Hub</strong>
</div>
