const db = require('../db');
const { recommendGemstone } = require('../services/recommendationService');
const { generateAIExplanation } = require('../services/openaiService');

// In-memory storage for recommendations when DB is not available
const inMemoryRecommendations = [];
let nextRecId = 1;

function validatePayload(body) {
  if (!body || !body.zodiac) return false;
  if (typeof body.zodiac !== 'string') return false;
  return true;
}

async function createRecommendation(req, res, next) {
  try {
    const { name, zodiac, birth_date, birth_time, birth_place } = req.body;
    if (!validatePayload(req.body)) {
      return res.status(400).json({ error: 'Invalid payload. zodiac is required.' });
    }

    const gem = recommendGemstone(zodiac);
    if (!gem) {
      return res.status(400).json({ error: 'Invalid zodiac sign' });
    }

    const userId = req.user?.id || null;
    const aiExplanation = await generateAIExplanation({ name, zodiac, gemstone: gem.gemstone, birth_date, birth_time, birth_place });

    // Try DB first, fall back to in-memory
    if (process.env.DATABASE_URL) {
      try {
        const result = await db.query(
          `INSERT INTO recommendations (user_id, name, zodiac, birth_date, birth_time, birth_place, 
            zodiac_sign, recommended_gemstone, generated_reason, created_at) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW()) 
           RETURNING id, user_id, name, zodiac, birth_date, birth_time, birth_place, zodiac_sign, recommended_gemstone, generated_reason, created_at`,
          [userId, name, zodiac, birth_date, birth_time, birth_place, zodiac, gem.gemstone, aiExplanation.reason]
        );

        return res.status(201).json({
          gemstone: gem.gemstone,
          planet: gem.planet,
          description: gem.description,
          benefits: gem.benefits,
          wearingMethod: 'Consult an astrologer for proper placement',
          aiExplanation,
          record: result.rows[0],
        });
      } catch (dbErr) {
        console.warn('DB recommendation failed, using in-memory:', dbErr.message);
      }
    }

    // In-memory fallback
    const record = {
      id: nextRecId++,
      user_id: userId,
      name,
      zodiac,
      birth_date,
      birth_time,
      birth_place,
      zodiac_sign: zodiac,
      recommended_gemstone: gem.gemstone,
      generated_reason: aiExplanation.reason,
      created_at: new Date(),
    };
    inMemoryRecommendations.push(record);

    return res.status(201).json({
      gemstone: gem.gemstone,
      planet: gem.planet,
      description: gem.description,
      benefits: gem.benefits,
      wearingMethod: 'Consult an astrologer for proper placement',
      aiExplanation,
      record,
    });
  } catch (err) {
    console.error('Recommendation error:', err.message);
    next(err);
  }
}

async function getHistory(req, res, next) {
  try {
    const userId = req.user?.id;

    // Try DB first
    if (process.env.DATABASE_URL) {
      try {
        let query = 'SELECT id, user_id, name, zodiac, recommended_gemstone, created_at FROM recommendations';
        let params = [];

        if (userId) {
          query += ' WHERE user_id = $1';
          params.push(userId);
        }

        query += ' ORDER BY created_at DESC LIMIT 100';
        const result = await db.query(query, params);
        res.json({ data: result.rows });
        return;
      } catch (dbErr) {
        console.warn('DB history failed, using in-memory:', dbErr.message);
      }
    }

    // In-memory fallback
    let data = inMemoryRecommendations;
    if (userId) {
      data = data.filter(r => r.user_id === userId);
    }
    data = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 100);
    
    res.json({ data });
  } catch (err) {
    console.error('History error:', err.message);
    next(err);
  }
}

module.exports = { createRecommendation, getHistory };
