import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'

export default function Home(){
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 100])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])
  const opacity = useTransform(scrollY, [0, 200], [1, 0])

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const ZODIACS = [
    { sign: 'Leo', gem: 'Ruby', color: 'from-red-600 to-red-400' },
    { sign: 'Taurus', gem: 'Diamond', color: 'from-blue-600 to-blue-400' },
    { sign: 'Gemini', gem: 'Emerald', color: 'from-green-600 to-green-400' },
    { sign: 'Cancer', gem: 'Pearl', color: 'from-purple-600 to-purple-400' },
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section with Parallax */}
      <motion.div style={{ opacity }} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div style={{ y: y1 }} className="absolute top-10 left-10 w-64 h-64 bg-purple/30 rounded-full blur-3xl"></motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-10 right-10 w-96 h-96 bg-gold/20 rounded-full blur-3xl"></motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center"
        >
          <h1 className="text-6xl md:text-7xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gold via-purple to-gold">
            GemStone AI Advisor
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover your cosmic gemstone through ancient astrology and modern AI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative z-10 flex gap-4"
        >
          <Link to="/recommend" className="px-8 py-3 rounded-lg gold-gradient font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
            ✨ Get Recommendation
          </Link>
          <Link to="/signup" className="px-8 py-3 rounded-lg border-2 border-purple font-semibold hover:bg-purple/10 transition-all">
            Create Account
          </Link>
        </motion.div>

        {/* Floating Zodiac Icons */}
        <div className="relative z-10 mt-20 h-40 w-full flex justify-center items-center gap-8">
          {ZODIACS.map((z, i) => (
            <motion.div
              key={z.sign}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, delay: i * 0.2, repeat: Infinity }}
              className={`w-16 h-16 rounded-full bg-gradient-to-br ${z.color} flex items-center justify-center text-white font-bold text-xs text-center shadow-lg hover:shadow-2xl cursor-pointer transition-all`}
            >
              {z.sign}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Features Section with Scroll Animation */}
      <div className="relative py-20 px-6 bg-gradient-to-b from-transparent via-purple/5 to-transparent">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose GemStone?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '✨', title: 'AI-Powered', desc: 'Advanced AI generates personalized gemstone insights' },
              { icon: '🔮', title: 'Astrological', desc: 'Based on traditional Vedic and modern astrology' },
              { icon: '🎯', title: 'Accurate', desc: 'Proven patterns matched to your zodiac sign' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="glass p-6 rounded-lg text-center group hover:bg-purple/20 transition-all"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Zodiac Gallery */}
      <div className="relative py-20 px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">All 12 Zodiac Signs</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'].map((z, i) => (
              <motion.div
                key={z}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="glass p-4 rounded-lg text-center cursor-pointer group"
              >
                <div className="text-3xl mb-2 group-hover:animate-spin transition-all">{String.fromCharCode(9733 + (i % 12))}</div>
                <p className="font-semibold">{z}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Call to Action Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 px-6 text-center"
      >
        <div className="max-w-2xl mx-auto glass p-12 rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Discover Your Gemstone?</h2>
          <p className="text-gray-300 mb-6">Join thousands who found their perfect gemstone match</p>
          <Link to="/recommend" className="inline-block px-8 py-3 rounded-lg gold-gradient font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
            Start Your Journey
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
