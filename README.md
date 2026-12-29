# Campus Lost and Found

A website for reporting and viewing lost or found items on campus.

**Live website:** https://campus-lost-found-frontend-93gh.onrender.com/

## Run locally

You need Node.js and a MongoDB connection string.

1. In `backend/`, create a `.env` file based on `.env.example` and add your MongoDB connection string as `MONGO_URI`.
2. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. In a second terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

Open the local address shown by Vite in your browser. Keep your `.env` file private; do not commit it.
