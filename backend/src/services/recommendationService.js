const GEM_DATA = {
  Aries: { gemstone: 'Red Coral', planet: 'Mars', benefits: 'Courage, vitality, protection', description: 'Vibrant red gem, boosts courage and determination.' },
  Taurus: { gemstone: 'Diamond', planet: 'Venus', benefits: 'Wealth, stability, love', description: 'Clear brilliant gem, attracts stability and prosperity.' },
  Gemini: { gemstone: 'Emerald', planet: 'Mercury', benefits: 'Intellect, expression, balance', description: 'Green stone for communication and mental clarity.' },
  Cancer: { gemstone: 'Pearl', planet: 'Moon', benefits: 'Emotional balance, calm', description: 'Soft luminous gem for emotional harmony.' },
  Leo: { gemstone: 'Ruby', planet: 'Sun', benefits: 'Confidence, leadership, energy', description: 'Fiery red gem for leadership and vitality.' },
  Virgo: { gemstone: 'Emerald', planet: 'Mercury', benefits: 'Focus, healing, organization', description: 'Green stone for clarity and practicality.' },
  Libra: { gemstone: 'Diamond', planet: 'Venus', benefits: 'Harmony, attraction, elegance', description: 'Brilliant gem for balance and harmony.' },
  Scorpio: { gemstone: 'Red Coral', planet: 'Mars', benefits: 'Strength, protection, passion', description: 'Intense red gem for power and transformation.' },
  Sagittarius: { gemstone: 'Yellow Sapphire', planet: 'Jupiter', benefits: 'Luck, wisdom, expansion', description: 'Golden gem for spiritual growth and fortune.' },
  Capricorn: { gemstone: 'Blue Sapphire', planet: 'Saturn', benefits: 'Discipline, success, focus', description: 'Deep blue stone for ambition and achievement.' },
  Aquarius: { gemstone: 'Blue Sapphire', planet: 'Saturn', benefits: 'Clarity, innovation, protection', description: 'Cool blue gem for insight and vision.' },
  Pisces: { gemstone: 'Yellow Sapphire', planet: 'Jupiter', benefits: 'Spiritual growth, optimism', description: 'Warm yellow stone for intuition and creativity.' },
};

function recommendGemstone(zodiac) {
  if (!GEM_DATA[zodiac]) {
    return null;
  }
  return GEM_DATA[zodiac];
}

module.exports = { recommendGemstone, GEM_DATA };
