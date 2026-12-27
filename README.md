# TableHouse - Restaurant Menu & Table Reservation System

Full-stack web application built with React, Node.js (Express), PostgreSQL, Bootstrap, Vitest, and Docker.

## Features

- **6 Pages:** Home (`/`), Login (`/login`), Register (`/register`), Menu (`/menu`), Reserve a Table (`/reserve`), My Reservations (`/reservations`).
- **8 REST API Endpoints:** `GET`, `POST`, and `DELETE` routes with JWT authentication and `bcrypt` password hashing.
- **Business Rules:** Fixed non-overlapping time slots (`12:00`, `14:00`, `18:00`, `20:00`), past date/time rejection, table capacity checks, PostgreSQL `UNIQUE (table_id, date, time_slot)` constraint against double booking, and server-side ownership checks on cancellations.

## Local Setup & Run

1. **PostgreSQL:** Create a database named `tablehouse`, create tables (`users`, `menu_items`, `tables`, `reservations`), and insert seed data for `menu_items` and `tables`.
2. **Backend:**
   - `cd backend`
   - Copy `.env.example` to `.env` and fill in your PostgreSQL password and `JWT_SECRET`
   - `npm install`
   - `npm run dev`
3. **Frontend:**
   - `cd frontend`
   - `npm install`
   - `npm run dev`
   - Open `http://localhost:5173` in your browser.

## Unit Tests

- Run `npm test` inside the `frontend` folder.

## Run with Docker

- Run `docker compose up --build` from the root `tablehouse` folder.

## Demo Test Account

- **Email:** `elie@test.com`
- **Password:** `password123`

## AI Assistance Declaration (<= 30%)

AI assistance was used for Bootstrap layout structuring, debugging validation edge cases, and drafting initial test/Docker configuration templates. All application logic, SQL queries, API routes, and integrations were reviewed, tested, and verified independently.
