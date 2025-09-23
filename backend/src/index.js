
import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import connectDB from './db.js'
import candidatesRouter from './routes/candidates.js';
import RolesRoute from './routes/roles.js';
import evaluationsRouter from './routes/evaluations.js';
import RespoonseRouter from './routes/responses.js'
import UploadRoute from './routes/uploads.js'
import InterviewRoute from './routes/interviews.js';
const app = express();
const PORT = process.env.PORT || 5000;
connectDB();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({ ok: false, error: err.message });
});

app.use('/api',RolesRoute);
app.use('/api',candidatesRouter)
app.use('/api',evaluationsRouter)
app.use('/api',RespoonseRouter)
app.use('/api',InterviewRoute)
app.use('/api',UploadRoute);
app.get(['/health', '/'], (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
