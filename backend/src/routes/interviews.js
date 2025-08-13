import express from 'express';
import Interview from '../models/Interview.js';
import Role from '../models/Role.js';
import { generateQuestions } from '../services/questionGenerator.js';
const router = express.Router();

// GET /api/interviews - skeleton
router.get('/api/interviews', (req, res) => {
  res.json({ ok: true, route: 'interviews' });
});

// POST /api/interviews - create interview with LLM stub
router.post('/api/interviews', async (req, res) => {
  const { role_id, role_title } = req.body;
  let title = role_title;
  try {
    if (role_id) {
      const role = await Role.findById(role_id);
      if (!role) return res.status(404).json({ ok: false, error: 'Role not found' });
      title = role.title;
    }
    if (!title) return res.status(400).json({ ok: false, error: 'role_title or role_id required' });
    const introduction = `Hi — thanks for applying to the ${title} role. We'll ask 6 short questions. Please keep answers under 3 minutes.`;
    const questions = generateQuestions(title);
    const interview = await Interview.create({ role_id, introduction, questions });
    res.status(201).json({ ok: true, interview });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
