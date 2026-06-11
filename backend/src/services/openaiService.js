const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function buildFallbackExplanation({ name, zodiac, gemstone, birth_date, birth_time, birth_place }) {
  const shortBirth = [birth_date, birth_time, birth_place].filter(Boolean).join(' • ') || 'a unique birth chart profile';
  return {
    reason: `${name ? `${name}'s ` : ''}${gemstone} aligns with ${zodiac} energy and supports emotional balance based on ${shortBirth}.`,
    benefits: `Strengthens intuition, boosts confidence, and harmonizes emotional energy for ${zodiac} individuals.`,
    precautions: `Wear with intention, avoid during major life transitions without professional guidance.`,
    bestDay: zodiac === 'Leo' ? 'Sunday' : zodiac === 'Taurus' ? 'Friday' : zodiac === 'Gemini' ? 'Wednesday' : 'Saturday',
  };
}

async function generateAIExplanation({ name, zodiac, gemstone, birth_date, birth_time, birth_place }) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      console.warn('⚠️  OPENAI_API_KEY not set. Returning personalized fallback explanation.');
      return buildFallbackExplanation({ name, zodiac, gemstone, birth_date, birth_time, birth_place });
    }

    const userInfo = [
      name ? `Name: ${name}` : null,
      zodiac ? `Zodiac: ${zodiac}` : null,
      gemstone ? `Recommended Gemstone: ${gemstone}` : null,
      birth_date ? `Birth Date: ${birth_date}` : null,
      birth_time ? `Birth Time: ${birth_time}` : null,
      birth_place ? `Birth Place: ${birth_place}` : null,
    ].filter(Boolean).join('\n');

    const prompt = `You are a trusted astrology advisor. Craft a personalized gemstone insight using the user's information below and explain why ${gemstone} is the best match for their ${zodiac} zodiac sign.

User Details:
${userInfo}

Return ONLY valid JSON with these keys:
- reason: one sentence personalized explanation
- benefits: two to three specific benefits
- precautions: one to two careful guidance points
- bestDay: the best day to wear this gemstone

Do not include markdown or any additional text.`;

    const message = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
    });

    const responseText = message.choices[0].message.content.trim();
    const parsed = JSON.parse(responseText);

    return {
      reason: parsed.reason || `Astrologically aligned gemstone for ${zodiac}.`,
      benefits: parsed.benefits || 'Enhances your natural strengths.',
      precautions: parsed.precautions || 'Use with mindfulness and consult an astrologer if needed.',
      bestDay: parsed.bestDay || 'Sunday',
    };
  } catch (err) {
    console.error('OpenAI error:', err.message || err);
    return buildFallbackExplanation({ name, zodiac, gemstone, birth_date, birth_time, birth_place });
  }
}

module.exports = { generateAIExplanation };
