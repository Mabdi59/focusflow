import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI (optional)
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'FocusFlow backend is running' });
});

// Session feedback endpoint
app.post('/api/session-feedback', async (req, res) => {
  try {
    const { duration, notes, sessionType } = req.body;

    if (!duration) {
      return res.status(400).json({ error: 'Duration is required' });
    }

    // Check if OpenAI API key is configured
    if (!openai) {
      return res.json({ 
        success: true,
        feedback: `Excellent work! You completed a ${duration}-minute focus session. Remember to take regular breaks and stay hydrated. Keep building that focus muscle!`,
        duration,
        notes,
        sessionType,
        fallback: true,
      });
    }

    // Create prompt for OpenAI
    const prompt = `You are a productivity coach. A user just completed a ${duration}-minute focus session${sessionType ? ` (${sessionType})` : ''}.${notes ? ` They noted: "${notes}"` : ''}

Provide a brief, encouraging summary (2-3 sentences) and one actionable productivity tip. Be concise and motivating.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a supportive productivity coach who provides brief, actionable advice.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    const feedback = completion.choices[0].message.content;

    res.json({
      success: true,
      feedback,
      duration,
      notes,
      sessionType,
    });
  } catch (error) {
    console.error('Error generating feedback:', error);
    
    // Provide fallback response if OpenAI API fails
    res.status(200).json({
      success: true,
      feedback: `Excellent work! You completed a ${req.body.duration}-minute focus session. Remember to take regular breaks and stay hydrated. Keep building that focus muscle!`,
      duration: req.body.duration,
      notes: req.body.notes,
      sessionType: req.body.sessionType,
      fallback: true,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`OpenAI API Key configured: ${process.env.OPENAI_API_KEY ? 'Yes' : 'No (using fallback responses)'}`);
});
