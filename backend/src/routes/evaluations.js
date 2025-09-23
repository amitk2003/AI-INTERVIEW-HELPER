import express from 'express';
const router = express.Router();
router.get('/evaluations', (req, res) => {
  res.json({ ok: true, route: 'evaluations' });
});
export default router;
