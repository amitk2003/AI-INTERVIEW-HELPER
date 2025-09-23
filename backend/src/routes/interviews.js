import express from 'express';
import Interview from '../models/Interview.js';
import Role from '../models/Role.js';
import { generateQuestions } from '../services/questionGenerator.js';

const router = express.Router();

// GET /api/interviews - skeleton
router.get('/interviews', (req, res) => {
  res.json({ ok: true, route: 'interviews' });
});

// POST /interviews - create interview with LLM stub
router.post('/interviews', async (req, res) => {
  console.log('📩 Request headers:', req.headers);
  console.log('📩 Request body:', req.body);
  const { role_id, role_title } = req.body;
  const headerRoleId = req.headers._id;
  const finalRoleId = role_id || headerRoleId;
  let title = role_title;

  try {
    if (finalRoleId) {
      console.log(`🔍 Fetching role with ID: ${finalRoleId}`);
      const role = await Role.findById(finalRoleId);
      if (!role) {
        console.error('❌ Role not found');
        return res.status(404).json({ ok: false, error: 'Role not found' });
      }
      title = role.title;
      console.log(`✅ Role found: ${title}`);
    } 

    if (!title) {
      console.error('❌ Missing title or role_id');
      return res.status(400).json({ ok: false, error: 'role_title or role_id required' });
    }

    const introduction = `Hi — thanks for applying to the ${title} role. We'll ask 6 short questions. Please keep answers under 3 minutes.`;
    console.log('📝 Generating questions...');
    const questions = await Promise.race([
      generateQuestions(title),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Question generation timed out')), 10000))
    ]);
    console.log('✅ Questions generated:', questions);

    console.log('💾 Saving interview to DB...');
    const interview = await Interview.create({ role_id: finalRoleId, introduction, questions });
    console.log('✅ Interview saved:', interview);

    res.status(201).json({ ok: true, interview });
  } catch (err) {
    console.error('🔥 Error:', err.stack);
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
