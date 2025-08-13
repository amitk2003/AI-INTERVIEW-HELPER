import express from 'express';
import Response from '../models/Response.js';
const router = express.Router();

// GET /api/responses - skeleton
router.get('/api/response', (req, res) => {
  res.json({ ok: true, route: 'responses' });
});

// POST /api/interviews/:id/questions/:qid/response
router.post('/api/interviews/:id/questions/:qid/response', async (req, res) => {
  const { candidate_id, video_path, transcript, summary } = req.body;
  const interview_id = req.params.id;
  const question_id = req.params.qid;
  if (!candidate_id || !video_path) {
    return res.status(400).json({ ok: false, error: 'candidate_id and video_path are required.' });
  }
  try {
    const response = await Response.create({
      candidate_id,
      interview_id,
      question_id,
      video_path,
      transcript: transcript || '',
      summary: summary || ''
    });
    res.status(201).json({ ok: true, response });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
