import express from 'express';
import Role from '../models/Role.js';
const router = express.Router();

// GET /api/roles - list all roles
router.get('/api/All_roles', async (req, res) => {
  try {
    const roles = await Role.find();
    res.json({ ok: true, roles });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// POST /api/roles - create a new role
router.post('/api/create_role', async (req, res) => {
  // Accept both 'desc' and 'description' for flexibility
  const { title, description, desc } = req.body;
  const finalDescription = description || desc;
  if (!title || !finalDescription) {
    return res.status(400).json({ ok: false, error: 'Title and description are required.' });
  }
  try {
    const role = await Role.create({ title, description: finalDescription });
    res.status(201).json({ ok: true, role });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
