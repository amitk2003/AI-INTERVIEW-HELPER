import express from 'express';
import Candidate from '../models/Candidate.js';
const router = express.Router();

// GET /api/candidates - skeleton
router.get('/candidates', (req, res) => {
  res.json({ ok: true, route: 'candidates' });
});

// POST /candidates - register a candidate
router.post('/candidates', async (req, res) => {
  const { name, email, interview_id,role_id } = req.body;
  if (!name || !email || !interview_id || !role_id) {
    return res.status(400).json({ ok: false, error: 'Name, email, and interview_id are required.' });
  }
  try {
    const candidate = await Candidate.create({ name, email, interview_id,role_id });
    res.status(201).json({ ok: true, candidate });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
