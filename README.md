# AI Interview Helper — MVP

## Tech Stack
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Frontend:** React (Vite)
- **Other:** Multer (file uploads), dotenv, morgan, cors

## Environment Variables
Create a `.env` file in `backend/` with:
- `MONGO_URI` — MongoDB connection string
- `PORT` — Backend server port (default: 5000)
- `UPLOAD_DIR` — Directory for uploaded videos (e.g., `./uploads`)
- `OPENAI_API_KEY` — (for LLM integration, optional)
- `STT_API_KEY` — (for STT integration, optional)

## Run Commands

### Backend
```sh
cd backend
npm install
npm run dev   # Starts Express server with nodemon
```

### Frontend
```sh
cd frontend
npm install
npm run dev   # Starts React app (Vite)
```

## Project Structure
- `backend/` — Express API, models, routes, services
- `frontend/` — React app, pages, components

## Onboarding
1. Clone repo
2. Set up `.env` in `backend/`
3. Run backend and frontend as above
4. See `step-by-step-implementation.txt` for atomic tasks

---
See `prd.txt` and `database-schema-mvp.json` for requirements and data model.
