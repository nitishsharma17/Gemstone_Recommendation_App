import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const nav = useNavigate()
  const [user, setUser] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [hoveredId, setHoveredId] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try{
        const token = localStorage.getItem('token')
        const config = { headers: { Authorization: `Bearer ${token}` } }
        
        const userRes = await api.get('/api/auth/profile', config)
        setUser(userRes.data)

        const histRes = await api.get('/api/recommend/history', config)
        setHistory(histRes.data || [])
      }catch(err){
        console.log('Error:', err)
        localStorage.removeItem('token')
        nav('/login')
      }finally{ setLoading(false) }
    }
    fetchData()
  }, [nav])

  function handleLogout(){
    localStorage.removeItem('token')
    nav('/')
  }

  if(loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }} className="w-16 h-16 border-4 border-purple border-t-gold rounded-full"></motion.div>
    </div>
  )

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <motion.div animate={{ y: [0, 40, 0], x: [0, -20, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute top-32 right-20 w-80 h-80 bg-purple/5 rounded-full blur-3xl"></motion.div>
        <motion.div animate={{ y: [0, -40, 0], x: [0, 20, 0] }} transition={{ duration: 15, repeat: Infinity, delay: 2 }} className="absolute bottom-32 left-20 w-96 h-96 bg-gold/3 rounded-full blur-3xl"></motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <AnimatePresence>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="glass p-8 rounded-2xl border border-purple/30 mb-8">
            <div className="flex justify-between items-start">
              <div>
                <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="text-4xl font-bold mb-2">
                  Welcome, <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold to-purple">{user?.name}</span>! 👋
                </motion.h1>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-3xl">💎</motion.div>
                    <div>
                      <p className="text-gray-400 text-sm">Total Recommendations</p>
                      <p className="text-2xl font-bold text-gold">{history.length}</p>
                    </div>
                  </div>
                  <div className="w-px bg-purple/30"></div>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => nav('/recommend')} className="px-6 py-2 rounded-lg bg-gradient-to-r from-gold to-purple text-white font-semibold hover:shadow-lg hover:shadow-gold/50 transition-all">
                    ✨ New Recommendation
                  </motion.button>
                </motion.div>
              </div>
              <motion.button initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleLogout} className="px-4 py-2 rounded-lg border border-red-500/50 text-red-400 hover:bg-red-500/10 transition-all">
                🚪 Logout
              </motion.button>
            </div>
          </motion.div>

          {history.length > 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h2 className="text-2xl font-bold mb-4 text-gold">✨ Your Gemstone Journey</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {history.map((rec, i) => (
                  <motion.div
                    key={rec.id || i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onHoverStart={() => setHoveredId(rec.id || i)}
                    onHoverEnd={() => setHoveredId(null)}
                    className="relative group"
                  >
                    <motion.div className="glass p-6 rounded-xl border border-purple/30 hover:border-gold/50 transition-all cursor-pointer relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-gold/10 to-purple/10 pointer-events-none"
                        initial={{ opacity: 0, x: -100 }}
                        animate={hoveredId === (rec.id || i) ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
                        transition={{ duration: 0.4 }}
                      ></motion.div>

                      <div className="relative z-10">
                        <motion.div animate={hoveredId === (rec.id || i) ? { y: -5 } : { y: 0 }} className="flex items-center gap-3 mb-3">
                          <motion.span animate={hoveredId === (rec.id || i) ? { scale: 1.2, rotate: 12 } : { scale: 1, rotate: 0 }} className="text-3xl">💎</motion.span>
                          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold to-purple">{rec.recommended_gemstone}</h3>
                        </motion.div>

                        <div className="space-y-2 mb-4">
                          <p className="text-sm text-gray-300">
                            <span className="text-gray-400">Zodiac:</span> <span className="font-semibold">{rec.zodiac_sign}</span>
                          </p>
                          {rec.birth_date && <p className="text-sm text-gray-300"><span className="text-gray-400">Birth Date:</span> <span className="font-semibold">{rec.birth_date}</span></p>}
                          <p className="text-xs text-gray-500">
                            🕐 {new Date(rec.created_at).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                          </p>
                        </div>

                        {rec.generated_reason && (
                          <motion.div initial={{ opacity: 0 }} animate={hoveredId === (rec.id || i) ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.1 }} className="text-xs text-gray-400 italic line-clamp-2">
                            "{rec.generated_reason.substring(0, 80)}..."
                          </motion.div>
                        )}
                      </div>

                      <motion.div className="absolute inset-0 border border-gold/0 rounded-xl group-hover:border-gold/50 transition-colors pointer-events-none" initial={{ opacity: 0 }} animate={hoveredId === (rec.id || i) ? { opacity: 1 } : { opacity: 0 }}></motion.div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="glass p-12 rounded-2xl border border-purple/30 text-center">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="text-5xl mb-4">🔮</motion.div>
              <h3 className="text-xl font-semibold text-gray-300 mb-4">No Recommendations Yet</h3>
              <p className="text-gray-400 mb-6">Start your gemstone journey by getting your first personalized recommendation!</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => nav('/recommend')} className="px-8 py-3 rounded-lg bg-gradient-to-r from-gold to-purple text-white font-semibold">
                ✨ Get Your First Gemstone
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
