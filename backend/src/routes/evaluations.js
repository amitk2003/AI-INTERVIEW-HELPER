import express from 'express';
const router = express.Router();
router.get('/api/eval_info', (req, res) => {
  res.json({ ok: true, route: 'evaluations' });
});
export default router;
