require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();

// ✅ IMPORT ROUTES FIRST
const aiRoutes = require('./routes/ai');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

// ✅ THEN middleware
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// ✅ THEN connect routes
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'Hikari backend is alive ⚔️' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Hikari backend running on port ${PORT}`));