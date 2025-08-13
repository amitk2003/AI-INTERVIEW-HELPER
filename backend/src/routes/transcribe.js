import express from 'express';
import { transcribe } from '../services/transcribeAdapter.js';
import Response from '../models/Response.js';
const router = express.Router();

// POST /api/transcribe
router.post('/api/transcribe', async (req, res) => {
  const { video_path, response_id } = req.body;
  if (!video_path) {
    return res.status(400).json({ ok: false, error: 'video_path is required.' });
  }
  try {
    const result = await transcribe(video_path);
    // Optionally update Response document if response_id is provided
    if (response_id) {
      await Response.findByIdAndUpdate(response_id, { transcript: result.transcript });
    }
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
