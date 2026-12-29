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

For MongoDB Atlas:

1. Create a free cluster and a database user in Atlas.
2. In **Network Access**, allow your current IP address.
3. Copy the Node.js connection string and replace the username, password, and cluster host in `backend/.env`.
4. Keep `CampusLostFoundDB` as the database name in the URI.

Do not commit `backend/.env`; it is ignored by Git. The API starts only after MongoDB connects successfully.

## Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend is served by Vite, normally at `http://localhost:5173`. It proxies `/api` requests to `http://localhost:5000`.

## Deploy on Render

The root `render.yaml` defines the Express API and React static site. In Render, create a new Blueprint from this GitHub repository and deploy the two services. Enter the Atlas connection URI as the API service's `MONGO_URI` secret when prompted; do not put it in `render.yaml` or GitHub.

The API uses Render's free instance plan, which may spin down when idle. After the API service is created, open its **Connect → Outbound** panel and add the listed CIDR ranges to the MongoDB Atlas project's **Network Access** IP access list. Avoid `0.0.0.0/0`. Once the API can connect to Atlas, redeploy it if needed; the static site gets the API hostname automatically from the Blueprint.

## API endpoints

- `POST /api/items` - create a report
- `GET /api/items` - list reports
- `GET /api/items/:id` - get a report
- `PUT /api/items/:id` - update or change status
- `DELETE /api/items/:id` - delete a report
- `GET /api/dashboard` - dashboard statistics
