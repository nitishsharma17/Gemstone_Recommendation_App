import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function GemCard({ data }){
  const { gemstone, planet, description, benefits, aiExplanation } = data
  const [expandedSection, setExpandedSection] = useState(null)

  const gemstoneIcons = {
    'Red Coral': '🔴', 'Diamond': '💎', 'Emerald': '💚', 'Pearl': '⚪',
    'Ruby': '❤️', 'Yellow Sapphire': '💛', 'Blue Sapphire': '💙'
  }

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateX: -10 },
    visible: { opacity: 1, scale: 1, rotateX: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.4 } })
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative perspective"
    >
      {/* Animated Background Glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold/20 to-purple/20 blur-2xl pointer-events-none"
      ></motion.div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [-20, 20, -20], x: [0, 15, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            style={{ left: `${20 + i * 30}%`, top: `${30 + i * 20}%` }}
          ></motion.div>
        ))}
      </div>

      {/* Main Card */}
      <motion.div 
        className="glass relative p-8 rounded-2xl border border-gold/30 hover:border-gold/60 transition-all shadow-2xl"
        whileHover={{ boxShadow: '0 0 40px rgba(251, 191, 36, 0.3)' }}
      >
        {/* Header Section */}
        <motion.div custom={0} variants={itemVariants} initial="hidden" animate="visible" className="flex items-start justify-between mb-6 pb-6 border-b border-purple/30">
          <div className="flex-1">
            <motion.h2 
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gold via-yellow-300 to-gold mb-2"
            >
              {gemstoneIcons[gemstone] || '💎'} {gemstone}
            </motion.h2>
            <motion.p animate={{ color: ['#d4af37', '#f6d861', '#d4af37'] }} transition={{ duration: 3, repeat: Infinity }} className="text-sm font-semibold">
              ⭐ Planet: {planet}
            </motion.p>
          </div>
          
          {/* Animated Gem Circle */}
          <motion.div 
            animate={{ rotate: 360, y: [0, -10, 0] }}
            transition={{ rotate: { duration: 8, repeat: Infinity }, y: { duration: 3, repeat: Infinity } }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-gold to-purple flex items-center justify-center shadow-lg relative overflow-hidden"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent to-white/20"
            ></motion.div>
            <span className="text-3xl font-bold text-black relative z-10">{gemstone.split(' ')[0][0]}</span>
          </motion.div>
        </motion.div>

        {/* Description Section */}
        <motion.div custom={1} variants={itemVariants} initial="hidden" animate="visible" className="mb-6">
          <motion.p className="text-gray-200 leading-relaxed text-base">
            {description}
          </motion.p>
        </motion.div>

        {/* Benefits & Wearing Grid */}
        <motion.div custom={2} variants={itemVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <motion.div 
            className="glass p-4 rounded-xl border border-purple/50 cursor-pointer relative overflow-hidden group"
            onClick={() => setExpandedSection(expandedSection === 'benefits' ? null : 'benefits')}
            whileHover={{ scale: 1.02, borderColor: 'rgba(251, 191, 36, 0.8)' }}
          >
            <motion.div
              animate={{ x: expandedSection === 'benefits' ? 0 : -100 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-r from-gold/10 to-purple/10 pointer-events-none"
            ></motion.div>
            <h4 className="font-bold text-gold mb-2 flex items-center gap-2 relative z-10">
              <span className="text-xl">✨</span> Benefits
            </h4>
            <motion.p 
              animate={{ height: expandedSection === 'benefits' ? 'auto' : 60 }}
              className="text-sm text-gray-200 overflow-hidden relative z-10"
            >
              {benefits}
            </motion.p>
            <motion.div
              animate={{ rotate: expandedSection === 'benefits' ? 180 : 0 }}
              className="absolute top-4 right-4 text-gold text-xl relative z-20"
            >
              ▼
            </motion.div>
          </motion.div>

          <motion.div 
            className="glass p-4 rounded-xl border border-purple/50 cursor-pointer relative overflow-hidden group"
            onClick={() => setExpandedSection(expandedSection === 'wearing' ? null : 'wearing')}
            whileHover={{ scale: 1.02, borderColor: 'rgba(251, 191, 36, 0.8)' }}
          >
            <motion.div
              animate={{ x: expandedSection === 'wearing' ? 0 : -100 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-r from-gold/10 to-purple/10 pointer-events-none"
            ></motion.div>
            <h4 className="font-bold text-gold mb-2 flex items-center gap-2 relative z-10">
              <span className="text-xl">🎯</span> Wearing Tips
            </h4>
            <motion.p 
              animate={{ height: expandedSection === 'wearing' ? 'auto' : 60 }}
              className="text-sm text-gray-200 overflow-hidden relative z-10"
            >
              Consult an experienced astrologer for proper placement and timing. Wearing gemstones on the correct day and finger amplifies their benefits.
            </motion.p>
            <motion.div
              animate={{ rotate: expandedSection === 'wearing' ? 180 : 0 }}
              className="absolute top-4 right-4 text-gold text-xl relative z-20"
            >
              ▼
            </motion.div>
          </motion.div>
        </motion.div>

        {/* AI Explanation Section */}
        {aiExplanation && (
          <motion.div 
            custom={3} 
            variants={itemVariants} 
            initial="hidden" 
            animate="visible" 
            className="border-t border-purple/30 pt-6"
          >
            <motion.h3 
              animate={{ color: ['#fbbf24', '#f59e0b', '#fbbf24'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-lg font-bold mb-4 flex items-center gap-2"
            >
              <span className="text-2xl">🤖</span> AI-Powered Insights
            </motion.h3>

            <div className="space-y-3">
              {aiExplanation.reason && (
                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-4 glass rounded-lg border border-gold/30 relative overflow-hidden group"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></motion.div>
                  <p className="text-xs font-semibold text-gold mb-1 relative z-10">💡 Why This Gemstone?</p>
                  <p className="text-sm text-gray-200 relative z-10">{aiExplanation.reason}</p>
                </motion.div>
              )}
              
              {aiExplanation.benefits && (
                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-4 glass rounded-lg border border-gold/30 relative overflow-hidden group"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></motion.div>
                  <p className="text-xs font-semibold text-gold mb-1 relative z-10">🌟 Additional Benefits</p>
                  <p className="text-sm text-gray-200 relative z-10">{aiExplanation.benefits}</p>
                </motion.div>
              )}
              
              {aiExplanation.precautions && (
                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-4 glass rounded-lg border border-orange-500/30 relative overflow-hidden group"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></motion.div>
                  <p className="text-xs font-semibold text-orange-400 mb-1 relative z-10">⚠️ Precautions</p>
                  <p className="text-sm text-gray-200 relative z-10">{aiExplanation.precautions}</p>
                </motion.div>
              )}
              
              {aiExplanation.bestDay && (
                <motion.div
                  whileHover={{ x: 5 }}
                  animate={{ boxShadow: ['0 0 0px rgba(251, 191, 36, 0)', '0 0 20px rgba(251, 191, 36, 0.3)', '0 0 0px rgba(251, 191, 36, 0)'] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="p-4 glass rounded-lg border border-green-500/30 relative overflow-hidden group"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></motion.div>
                  <p className="text-xs font-semibold text-green-400 mb-1 relative z-10">📅 Best Day to Wear</p>
                  <p className="text-sm text-gray-200 relative z-10">{aiExplanation.bestDay}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Footer Accent */}
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent rounded-b-2xl"
        ></motion.div>
      </motion.div>
    </motion.div>
  )
}
