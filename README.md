# Intern Demo Project - Task Manager

A full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js).
This project features JWT authentication, protected routes, a dashboard with sidebar layout, and full CRUD capabilities for tasks.

## Tech Stack

### Frontend
- **React.js** (Vite)
- **TailwindCSS** (Styling)
- **React Router** (Navigation)
- **Axios** (API Requests)
- **Lucide React** (Icons)
- **Context API** (State Management)

### Backend
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **JWT** (Authentication)
- **Bcryptjs** (Password Hashing)

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas URI)

### Backend Setup
1. Navigate to `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file in `backend` root:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/intern-demo
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   ```
4. Start server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Demo Credentials
Since this is a fresh install, please **Sign Up** on the frontend to create a new account.
- **Login Route**: `/login`
- **Signup Route**: `/signup`

## API Endpoints

### Auth
- `POST /api/v1/auth/signup` - Register user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user profile (Protected)
- `PUT /api/v1/auth/me` - Update profile (Protected)

### Tasks (Protected)
- `GET /api/v1/tasks` - Get all tasks
- `POST /api/v1/tasks` - Create task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Scaling for Production
To scale this application for production, I would:

1.  **Dockerization**: Containerize Backend and Frontend separately. Use Docker Compose for local dev and orchestration (K8s/ECS) for production.
2.  **Database Scaling**: Use MongoDB Atlas with sharding/replication. Implement Redis for caching frequently accessed data (e.g., user profiles, task lists).
3.  **Load Balancing**: Run multiple instances of the backend API behind Nginx or AWS ALB.
4.  **CI/CD**: Set up GitHub Actions to automate testing and deployment pipelines.
5.  **Monitoring**: Add logging (Winston/Morgan) and monitoring (Prometheus/Grafana or Datadog) to track health and performance.
6.  **Security**: Set up proper CORS, Rate Limiting, Helmet.js headers, and strict input validation (Joi/Zod).



I built this project using vibe coding techniques to accelerate development and maintain clean structure.