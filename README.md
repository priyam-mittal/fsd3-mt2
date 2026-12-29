# Campus Lost and Found Portal

A full-stack React, Express, and MongoDB application for reporting and managing lost or found items on campus.

## Project structure

- `frontend/` - React (Vite) user interface
- `backend/` - Express REST API and Mongoose models

## Prerequisites

- Node.js 18 or newer
- MongoDB running locally or a MongoDB Atlas connection string

## Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Set `MONGO_URI` in `backend/.env` to a MongoDB database. The database name should be `CampusLostFoundDB`.

## Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend is served by Vite, normally at `http://localhost:5173`. It proxies `/api` requests to `http://localhost:5000`.

## API endpoints

- `POST /api/items` - create a report
- `GET /api/items` - list reports
- `GET /api/items/:id` - get a report
- `PUT /api/items/:id` - update or change status
- `DELETE /api/items/:id` - delete a report
- `GET /api/dashboard` - dashboard statistics
