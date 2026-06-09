import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { query } from '../db.js';

const router = Router();

router.get('/me', authenticateToken, async (req, res) => {
  const userId = req.user?.id;
  const result = await query('SELECT id, name, email, created_at FROM users WHERE id = $1', [userId]);
  if (result.rowCount === 0) {
    return res.status(404).json({ message: 'User not found.' });
  }

  return res.json({ user: result.rows[0] });
});

export default router;
