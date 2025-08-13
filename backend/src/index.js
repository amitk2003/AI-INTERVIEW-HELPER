

import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import connectDB from './db.js'
const app = express();
const PORT = process.env.PORT || 5000;
connectDB();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get(['/health', '/'], (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
