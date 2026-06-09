import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { createChatCompletion } from '../services/openai.js';
import { query } from '../db.js';
import { createPdfStream } from '../services/storage.js';

const router = Router();

router.post('/respond', authenticateToken, async (req, res) => {
  const { messages } = req.body;
  if (!Array.isArray(messages)) {
    return res.status(400).json({ message: 'Messages array is required.' });
  }

  const sanitized = messages.map((message: any) => ({ role: message.role, content: message.content }));
  const reply = await createChatCompletion(sanitized);
  return res.json({ reply });
});

router.get('/history', authenticateToken, async (req, res) => {
  const userId = req.user?.id;
  const result = await query('SELECT id, title, language, created_at FROM chats WHERE user_id = $1 ORDER BY updated_at DESC LIMIT 20', [userId]);
  return res.json({ chats: result.rows });
});

router.post('/export', authenticateToken, async (req, res) => {
  const { chatId } = req.body;
  if (!chatId) return res.status(400).json({ message: 'chatId is required.' });

  const messages = await query('SELECT role, content, created_at FROM messages WHERE chat_id = $1 ORDER BY created_at', [chatId]);
  const doc = createPdfStream(messages.rows);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="nova-chat-export.pdf"');
  doc.pipe(res);
  doc.end();
});

export default router;
