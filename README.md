# Islamic Quotes Management Application

A **full-stack web application** for sharing and managing Islamic quotes. Users can view, submit, and get inspired by meaningful quotes. Admins can approve, edit, or delete quotes to maintain quality.

## Project Overview

This application allows users to:

- Browse latest Islamic quotes.
- Submit their own quotes.
- Login and register using **Firebase Authentication**.
- Admins can review pending quotes before approval.
- Role-based access control (users vs admin).
- Responsive design using **Tailwind CSS**.

---

## Features

**User Features:**

- Register/Login with email and password.
- View latest quotes.
- Submit new quotes (stored in MongoDB).
- Logout functionality.

**Admin Features:**

- View pending quotes.
- Approve or delete submitted quotes.
- Role-based access control for protected routes.

**General Features:**

- Responsive UI for mobile and desktop.
- Hero section with typewriter effect.
- Latest Quotes section with dynamic data from backend.
- Navbar and footer components.

---

## Technology Stack

**Frontend:**

- React.js (with React Router for navigation)
- Tailwind CSS for styling
- `react-simple-typewriter` for hero animation
- Axios for API requests

**Backend:**

- Node.js + Express.js
- MongoDB Atlas for database
- JWT for authentication
- Bcrypt for password hashing
- CORS and dotenv for environment management

**Authentication:**

- Firebase Authentication for email/password signup/login
- Role stored in MongoDB for admin/user access control

---

## Getting Started

### Prerequisites

- Node.js >= 14
- npm or yarn
- MongoDB Atlas account
- Firebase project

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd islamic-quotes-app
Install dependencies

Frontend:

cd client
npm install


Backend:

cd server
npm install


Setup environment variables

Server (.env):

PORT=5000
DB_USER=<your-mongodb-username>
DB_PASS=<your-mongodb-password>


Firebase (firebase.config.js):

// Firebase config object
export const firebaseConfig = {
  apiKey: "<YOUR-API-KEY>",
  authDomain: "<YOUR-AUTH-DOMAIN>",
  projectId: "<YOUR-PROJECT-ID>",
  storageBucket: "<YOUR-STORAGE-BUCKET>",
  messagingSenderId: "<YOUR-MESSAGING-SENDER-ID>",
  appId: "<YOUR-APP-ID>",
};


Run the backend

cd server
npm start


Run the frontend

cd client
npm start


Frontend runs on http://localhost:3000

Backend runs on http://localhost:5000
```
