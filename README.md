📸 SanjayGram

SanjayGram is a **full-stack, Instagram-inspired social media application** built with the **MERN stack**. Authenticated users can share posts, follow friends, like and comment on content, and browse a personalized feed. The UI closely mirrors Instagram Web, featuring responsive layouts, polished light/dark themes, and a powerful Explore search for discovering new people.

## Table of Contents

* [Features](#features)
* [Tech Stack](#tech-stack)
* [Project Structure](#project-structure)
* [Getting Started](#getting-started)
  * [Prerequisites](#prerequisites)
  * [Installation](#installation)
  * [Environment Variables](#environment-variables)
  * [Running the App](#running-the-app)
* [Available Scripts](#available-scripts)
* [API Overview](#api-overview)
* [Development Notes](#development-notes)
* [Suggested Improvements](#suggested-improvements)
* [License](#license)

## Features

* 🔐 **Authentication**
  * Email/password authentication using JWT
  * Secure password hashing with bcrypt

* 🔎 **Explore & Search**
  * Debounced user search by name or email
  * Follow / unfollow users directly from search results

* 📰 **Personalized Feed**
  * Feed composed of followed accounts
  * Ordered by recency with like and comment interactions

* 👤 **Profiles**
  * User dashboards with follower/following counts
  * Post grids and Instagram-style post detail views

* ➕ **Create Post**
  * Create posts using image URLs
  * Instant image preview before posting

* 🎨 **UI & Theming**
  * Fully responsive AppShell (sidebar, story rail, bottom navigation)
  * Light/dark mode toggle persisted per user
  * Tailwind-driven design system with synced color variables
    
## Tech Stack

### Frontend

* Vite + React 18
* React Router v6
* Context API (Auth / Feed / Theme)
* Axios
* Tailwind CSS
* lucide-react icons

### Backend

* Node.js
* Express
* MongoDB (Mongoose)
* JWT authentication
* bcrypt.js
* express-async-errors

### Tooling

* ESLint
* PostCSS
* Autoprefixer
* Vite build pipeline

## Project Structure
client/
  src/
    components/
    context/
    pages/
    services/
    hooks/
server/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    utils/
    
## Getting Started

### Prerequisites

* Node.js **18+**
* npm **9+**
* MongoDB instance (local or cloud)

### Installation

Clone the repository and install dependencies for both backend and frontend.

# Backend
cd server
npm install

# Frontend
cd ../client
npm install

### Environment Variables
Copy the example environment files and update values as needed.

# Backend
cd server
copy .env.example .env   # Windows
# or
cp .env.example .env     # macOS/Linux

# Frontend
cd ../client
copy .env.example .env

#### Backend (`server/.env`)

| Variable         | Description                                |
| ---------------- | ------------------------------------------ |
| `PORT`           | Express server port (default: `5000`)      |
| `MONGODB_URI`    | MongoDB connection string                  |
| `JWT_SECRET`     | Long, random secret string                 |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`)                 |
| `CLIENT_ORIGIN`  | Frontend dev URL (`http://localhost:5173`) |

#### Frontend (`client/.env`)

| Variable        | Description                |
| --------------- | -------------------------- |
| `VITE_API_URL`  | Backend API base URL       |
| `VITE_APP_NAME` | Optional app name override |

### Running the App

# Backend
cd server
npm run dev

# Frontend (new terminal)
cd ../client
npm run dev

* Backend: **[http://localhost:5000](http://localhost:5000)**
* Frontend: **[http://localhost:5173](http://localhost:5173)**
  *(Vite will auto-select another port if 5173 is busy)*

## Available Scripts

### Backend (`/server`)

* `npm run dev` – Start Express with nodemon
* `npm start` – Start Express in production mode

### Frontend (`/client`)

* `npm run dev` – Start Vite dev server
* `npm run build` – Create a production build
* `npm run preview` – Preview production build locally
* `npm run lint` – Run ESLint

## API Overview

Authentication is required for all `/api/users` and `/api/posts` routes.

| Method | Endpoint                  | Description                |
| ------ | ------------------------- | -------------------------- |
| POST   | `/api/auth/register`      | Register a new user        |
| POST   | `/api/auth/login`         | Login and receive JWT      |
| GET    | `/api/auth/me`            | Get current user           |
| GET    | `/api/users/me`           | Authenticated user profile |
| GET    | `/api/users/search?q=`    | Search users               |
| GET    | `/api/users/:id`          | Get user profile           |
| POST   | `/api/users/:id/follow`   | Follow user                |
| POST   | `/api/users/:id/unfollow` | Unfollow user              |
| POST   | `/api/posts`              | Create a post              |
| GET    | `/api/posts/:id`          | Get post by ID             |
| GET    | `/api/posts/user/:id`     | Get posts by user          |
| GET    | `/api/posts/feed`         | Personalized feed          |
| POST   | `/api/posts/:id/like`     | Like a post                |
| POST   | `/api/posts/:id/unlike`   | Unlike a post              |
| POST   | `/api/posts/:id/comment`  | Comment on a post          |

## Development Notes

* Backend uses a **controller/service architecture**
* Business logic lives in `server/src/services`
* Auth middleware attaches `req.user` for protected routes
* User search sanitizes regex input and caps response size
* Frontend Contexts manage:
  * Authentication (token persistence & logout)
  * Feed updates
  * Theme persistence via `localStorage`
* Tailwind is extended with CSS variables to keep light/dark modes in sync
* Explore page uses debounced search to minimize API calls

## License

This project is licensed under the **MIT License**.
Feel free to use, modify, and distribute.
Happy building! 🚀
