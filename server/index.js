import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Routes
import studentsRouter from './routes/students.js';
import feeRouter from './routes/feeCategories.js';
import transactionsRouter from './routes/transactions.js';
import chequesRouter from './routes/cheques.js';
import usersRouter from './routes/users.js';
import authRouter from './routes/auth.js';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = `${process.env.MONGODB_URI}/${process.env.MONGODB_DB_NAME || 'smartfee'}?retryWrites=true&w=majority`;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/students',       studentsRouter);
app.use('/api/fee-categories', feeRouter);
app.use('/api/transactions',   transactionsRouter);
app.use('/api/cheques',        chequesRouter);
app.use('/api/users',          usersRouter);
app.use('/api/auth',           authRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// ── MongoDB Connect ───────────────────────────────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Atlas connected!');
    app.listen(PORT, () => {
      console.log(`🚀 SmartFee backend running at http://localhost:${PORT}`);
      console.log(`   API base: http://localhost:${PORT}/api`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
