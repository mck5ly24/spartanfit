# SpartanFit

**Developer:** Ronald Hester Jr.
**Course:** CSC 372 - Web Development
**University:** University of North Carolina at Greensboro

## Project Overview

SpartanFit is a full-stack fitness tracking application designed
for college students and individuals who want to stay consistent
with their workouts. Users can create accounts, track exercises,
manage workout history, and discover new exercises.

## Live Application

https://spartanfit.onrender.com

## Features

- User registration, login, and logout
- Personal workout dashboard
- Create, view, update, and delete workouts
- Workout statistics
- Searchable exercise library
- Exercise instructions and equipment information
- Responsive black, gold, and Kelly green interface

## Technologies Used

- React.js and Vite
- Node.js and Express.js
- PostgreSQL hosted on Neon
- JWT authentication
- bcryptjs password hashing
- wger Exercise API
- Render
- Git and GitHub

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Check server and database |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/workouts | Retrieve workouts |
| GET | /api/workouts/:id | Retrieve a specific workout |
| POST | /api/workouts | Create a workout |
| PUT | /api/workouts/:id | Update a workout |
| DELETE | /api/workouts/:id | Delete a workout |
| GET | /api/exercises | Retrieve external exercise data |

Workout endpoints require a valid JWT authentication token.

## Project Structure

```text
spartanfit/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    └── src/
        ├── pages/
        ├── api.js
        ├── App.jsx
        ├── App.css
        └── index.css
```

## Local Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/mck5ly24/spartanfit.git
cd spartanfit
```

### 2. Install dependencies

```bash
npm ci --prefix backend
npm ci --prefix frontend
```

### 3. Configure the backend

Create a PostgreSQL database and a `.env` file inside
the backend directory.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_generated_secret
```

Run the following SQL statements in PostgreSQL:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE workouts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exercise_name VARCHAR(150) NOT NULL,
    muscle_group VARCHAR(100) NOT NULL,
    sets INTEGER NOT NULL CHECK (sets > 0),
    reps INTEGER NOT NULL CHECK (reps > 0),
    weight NUMERIC(7,2) CHECK (weight >= 0),
    workout_date DATE NOT NULL DEFAULT CURRENT_DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Build and start the application

```bash
npm run build --prefix frontend
npm start --prefix backend
```

Open http://localhost:5000 in your browser.

## External API

SpartanFit integrates the wger Exercise API to retrieve
exercise names, muscle groups, equipment, and instructions.

API: https://wger.de/api/v2/exerciseinfo/

Exercise information is retrieved through the Express backend
and displayed directly within the React frontend.

## Reflection

### Design Choices

I chose React for the frontend because I had previous experience
with React and wanted to create a responsive interface that
updates without requiring a full page reload. I used Node.js
and Express for the backend because they allowed me to organize
the API using routes, controllers, and models.

I chose PostgreSQL because the application needed persistent
storage and a relationship between users and their workouts.
Each workout is associated with a specific user through a
foreign key.

I also chose a black, gold, and Kelly green color scheme to
give the application a clean and athletic appearance.

### Challenges

One of my biggest challenges was connecting the application
to the Neon database. I initially used an incorrect connection
string format and had to troubleshoot the connection through
the terminal and backend logs.

Another challenge was implementing JWT authentication, which
was something I had not previously used. I learned how tokens
are generated during login and verified before users can
access protected routes.

During deployment, I also encountered database connection
issues on Render. I resolved the problem by correcting the
production environment variables.

### Learning Outcomes

This project helped me understand how the frontend, backend,
database, and external APIs work together in a full-stack
application.

I gained experience with REST API development, authentication,
password hashing, asynchronous JavaScript, React state
management, PostgreSQL relationships, environment variables,
and deploying an application to a live hosting platform.

I also improved my troubleshooting skills by testing individual
API endpoints and using server logs to identify errors.

### Future Work

If I had additional time, I would add progress charts,
personal workout goals, exercise demonstration videos,
custom workout routines, and more detailed training statistics.

I would also improve authentication by adding password recovery
and stronger session management.