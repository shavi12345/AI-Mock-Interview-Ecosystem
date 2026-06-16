# AI Mock Interview Ecosystem

A robust, student-friendly full-stack application featuring JWT authentication and OTP email verification.

## Features

- **Render-Safe Startup:** The backend starts successfully even if SMTP is not configured.
- **Authentication:** Secure JWT-based authentication with OTP verification.
- **Health Check:** Monitor API status via the `/api/health` endpoint.
- **Mono-repo Structure:** Manage both frontend and backend from the root directory.

## Tech Stack

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (Frontend) & Render (Backend)

## Getting Started

### 1. Installation
Run this in the root directory:
```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

### 2. Environment Setup
Create a `.env` file in the `backend` folder using `backend/.env.example` as a template.

### 3. Local Development
Start both frontend and backend concurrently:
```bash
npm run dev
```

## Deployment Note
When deploying to Render, set the **Root Directory** to `backend` and ensure you URL-encode special characters in your `MONGO_URI` password.