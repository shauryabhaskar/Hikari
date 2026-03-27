const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../db/supabase');
const authMiddleware = require('../middleware/auth');

// SIGNUP
router.post('/signup', async (req, res) => {
  const {
  username,
  email,
  password,
  goal = "general",
  subjects = [],
  skill_level = "beginner",
  study_time = "1h"
} = req.body;

  if (!username || !email || !password)
    return res.status(400).json({ error: 'All fields required' });

  try {
    // Check if email already exists
    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existing) return res.status(400).json({ error: 'Email already registered' });

    // Hash password
    const password_hash = await bcrypt.hash(password, 12);

    // Insert user
    const { data: user, error } = await supabase
      .from('users')
      .insert([{ username, email, password_hash, goal, subjects, skill_level, study_time, xp: 0, level: 1, streak: 0 }])
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });

    // Create progress rows for all subjects
    const subjects_list = ['python', 'dbms', 'graph', 'iot', 'aiml', 'algo'];
    const progressRows = subjects_list.map(s => ({
      user_id: user.id, subject: s, lessons_completed: 0,
      total_lessons: s === 'dbms' ? 18 : s === 'iot' ? 16 : s === 'aiml' ? 24 : 20
    }));
    await supabase.from('user_progress').insert(progressRows);

    // Auto-earn First Step badge
    await supabase.from('user_badges').insert([{
      user_id: user.id, badge_name: 'First Step', badge_icon: '🌟'
    }]);

    // Issue JWT
    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.cookie('hikari_token', token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: 'lax'
    });

    res.json({
      success: true,
      user: { id: user.id, username: user.username, email: user.email, xp: 0, level: 1 }
    });

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: 'Email and password required' });

  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !user) return res.status(400).json({ error: 'Invalid email or password' });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(400).json({ error: 'Invalid email or password' });

    // Update last_active + streak
    const lastActive = new Date(user.last_active);
    const now = new Date();
    const diffDays = Math.floor((now - lastActive) / (1000 * 60 * 60 * 24));
    const newStreak = diffDays === 1 ? user.streak + 1 : diffDays === 0 ? user.streak : 0;
    const newXP = user.xp + 20; // +20 XP for daily login

    await supabase.from('users').update({
      last_active: now.toISOString(),
      streak: newStreak,
      xp: newXP
    }).eq('id', user.id);

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.cookie('hikari_token', token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: 'lax'
    });

    res.json({
      success: true,
      user: {
        id: user.id, username: user.username, email: user.email,
        xp: newXP, level: user.level, streak: newStreak
      }
    });

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// LOGOUT
router.post('/logout', (req, res) => {
  res.clearCookie('hikari_token');
  res.json({ success: true });
});

// GET CURRENT USER
router.get('/me', authMiddleware, async (req, res) => {
  const { data: user, error } = await supabase
    .from('users')
    .select('id, username, email, xp, level, streak, goal, subjects, skill_level, study_time, created_at')
    .eq('id', req.user.id)
    .single();

  if (error) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

module.exports = router;
