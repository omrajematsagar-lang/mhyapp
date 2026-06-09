import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import chatRoutes from './routes/chat.js';
import fileRoutes from './routes/files.js';
import userRoutes from './routes/user.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({ windowMs: 60_000, max: 120, standardHeaders: true, legacyHeaders: false }));

app.use('/auth', authRoutes);
app.use('/chat', chatRoutes);
app.use('/files', fileRoutes);
app.use('/user', userRoutes);

app.get('/', (_req, res) => {
  res.json({ status: 'Nova API is running' });
});

app.listen(port, () => {
  console.log(`Nova AI API listening on http://localhost:${port}`);
});
