import React, { useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import GemCard from '../components/GemCard'

const ZODIACS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];

const zodiacColors = {
  Aries: 'from-red-600 to-red-400', Taurus: 'from-green-600 to-green-400', Gemini: 'from-yellow-600 to-yellow-400',
  Cancer: 'from-purple-600 to-purple-400', Leo: 'from-orange-600 to-orange-400', Virgo: 'from-emerald-600 to-emerald-400',
  Libra: 'from-pink-600 to-pink-400', Scorpio: 'from-red-700 to-red-500', Sagittarius: 'from-blue-600 to-blue-400',
  Capricorn: 'from-gray-600 to-gray-400', Aquarius: 'from-cyan-600 to-cyan-400', Pisces: 'from-indigo-600 to-indigo-400',
}

export default function Recommend(){
  const [name, setName] = useState(''); const [zodiac, setZodiac] = useState('Leo'); const [birthDate, setBirthDate] = useState('')
  const [birthTime, setBirthTime] = useState(''); const [birthPlace, setBirthPlace] = useState('')
  const [loading, setLoading] = useState(false); const [result, setResult] = useState(null); const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e){ e.preventDefault(); setLoading(true); setSubmitted(true)
    try{
      const config = {}; const token = localStorage.getItem('token')
      if (token) config.headers = { Authorization: `Bearer ${token}` }
      const res = await api.post('/api/recommend', { name, zodiac, birth_date: birthDate, birth_time: birthTime, birth_place: birthPlace }, config)
      setResult(res.data)
    }catch(err){ alert(err?.response?.data?.error || 'Request failed'); setSubmitted(false) }
    finally{ setLoading(false) }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <motion.div animate={{ y: [0, 50, 0], x: [0, 30, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-20 left-10 w-72 h-72 bg-purple/10 rounded-full blur-3xl"></motion.div>
        <motion.div animate={{ y: [0, -50, 0], x: [0, -30, 0] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }} className="space-y-6">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass p-8 rounded-2xl border border-purple/30">
                <h2 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gold to-purple">✨ Gemstone Recommendation</h2>
                <p className="text-gray-400 mb-6">Enter your details to discover your perfect gemstone</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <label className="block text-sm text-gray-300 mb-2">Full Name</label>
                    <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" className="w-full p-3 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all placeholder-gray-500" />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <label className="block text-sm text-gray-300 mb-2">Zodiac Sign</label>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-4">
                      {ZODIACS.map(z => (
                        <motion.button key={z} type="button" onClick={() => setZodiac(z)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={`p-2 rounded-lg text-xs font-semibold transition-all ${zodiac === z ? `bg-gradient-to-r ${zodiacColors[z]} text-white shadow-lg` : 'glass hover:bg-purple/20'}`}>
                          {z}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">Birth Date (optional)</label>
                      <input type="date" value={birthDate} onChange={e=>setBirthDate(e.target.value)} className="w-full p-3 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">Birth Time (optional)</label>
                      <input type="time" value={birthTime} onChange={e=>setBirthTime(e.target.value)} className="w-full p-3 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">Birth Place (optional)</label>
                      <input value={birthPlace} onChange={e=>setBirthPlace(e.target.value)} placeholder="City, Country" className="w-full p-3 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all placeholder-gray-500" />
                    </div>
                  </motion.div>
                  <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full p-4 rounded-lg gold-gradient font-semibold text-lg disabled:opacity-50 transition-all">
                    {loading ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>⚡ Calculating...</motion.span> : '🔮 Get My Gemstone'}
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          ) : null}
          {result && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
              <GemCard data={result} />
              <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} onClick={() => { setResult(null); setSubmitted(false); setName(''); }} className="mt-6 w-full p-3 rounded-lg border border-gold text-gold hover:bg-gold/10 transition-all">
                ← Get Another Recommendation
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
