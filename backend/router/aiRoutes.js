const express = require('express');
const router = express.Router();
const { summarizeTasks, answerTaskQuestion } = require('../utils/gemini');

router.post('/summarize', async (req, res) => {
  try {
    const { tasks } = req.body;
    if (!tasks || !Array.isArray(tasks)) {
      return res.status(400).json({ error: 'Invalid tasks array' });
    }
    const summary = await summarizeTasks(tasks);
    res.json({ summary });
  } catch (err) {
    console.error('Summarization Error:', err);
    res.status(500).json({ error: 'Summarization failed' });
  }
});

router.post('/answer', async (req, res) => {
  try {
    const { task, question } = req.body;
    if (!task || !question) {
      return res.status(400).json({ error: 'Missing task or question' });
    }
    const answer = await answerTaskQuestion(task, question);
    res.json({ answer });
  } catch (err) {
    console.error('Answer Error:', err);
    res.status(500).json({ error: 'Answering failed' });
  }
});

module.exports = router;
