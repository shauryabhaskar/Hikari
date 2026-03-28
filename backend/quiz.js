// HIKARI - backend/routes/quiz.js
const express = require('express');
const router = express.Router();
const supabase = require('../db/supabase');
const { verifyToken } = require('../middleware/auth');

/**
 * GET /api/quiz/questions
 * Fetches random challenges based on subject and difficulty
 */
router.get('/questions', verifyToken, async (req, res) => {
  const { subject, limit = 5 } = req.query;

  try {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('id, question_text, option_a, option_b, option_c, option_d, difficulty')
      .eq('subject', subject.toLowerCase())
      .limit(limit);

    if (error) throw error;
    res.json({ success: true, questions: data });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not summon questions." });
  }
});

/**
 * POST /api/quiz/submit
 * Validates the "Spell" (Answer) and awards XP
 */
router.post('/submit', verifyToken, async (req, res) => {
  const { questionId, answer } = req.body;
  const userId = req.user.userId;

  try {
    // 1. Check if the answer is correct
    const { data: question } = await supabase
      .from('quiz_questions')
      .select('*')
      .eq('id', questionId)
      .single();

    const isCorrect = question.correct_answer === answer.toLowerCase();
    const xpReward = isCorrect ? 50 : 0;

    if (isCorrect) {
      // 2. Fetch current user stats
      const { data: user } = await supabase
        .from('users')
        .select('xp, level')
        .eq('id', userId)
        .single();

      let newXp = user.xp + xpReward;
      let newLevel = user.level;
      let leveledUp = false;

      // 3. Level Up Logic: Level increases every 500 XP
      if (newXp >= newLevel * 500) {
        newLevel += 1;
        leveledUp = true;
      }

      // 4. Update Database
      await supabase
        .from('users')
        .update({ xp: newXp, level: newLevel })
        .eq('id', userId);
        
      res.json({ 
        success: true, 
        correct: true, 
        xpEarned: xpReward, 
        leveledUp, 
        newLevel, 
        explanation: question.explanation 
      });
    } else {
      res.json({ 
        success: true, 
        correct: false, 
        xpEarned: 0, 
        correctAnswer: question.correct_answer,
        explanation: question.explanation 
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "The battle was interrupted." });
  }
});

module.exports = router;
