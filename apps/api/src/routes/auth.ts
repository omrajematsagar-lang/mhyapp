import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../db.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rowCount > 0) {
    return res.status(409).json({ message: 'Email already in use.' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const result = await query('INSERT INTO users(name, email, password_hash) VALUES($1, $2, $3) RETURNING id, email, name', [name, email, passwordHash]);
  const user = result.rows[0];

  return res.status(201).json({ user });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const result = await query('SELECT id, email, password_hash FROM users WHERE email = $1', [email]);
  if (result.rowCount === 0) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const user = result.rows[0];
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'nova-secret', {
    expiresIn: '7d'
  });

  return res.json({ token, user: { id: user.id, email: user.email } });
});

export default router;
