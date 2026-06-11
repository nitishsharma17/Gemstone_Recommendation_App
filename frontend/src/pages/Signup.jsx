import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { motion } from 'framer-motion'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [focusedField, setFocusedField] = useState(null)
  const navigate = useNavigate()

  async function handleSignup(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/api/auth/signup', { name, email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.4 } })
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div 
          animate={{ y: [0, 50, 0], x: [0, 30, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 15, repeat: Infinity }} 
          className="absolute top-10 left-10 w-96 h-96 bg-purple/10 rounded-full blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ y: [0, -50, 0], x: [0, -30, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 18, repeat: Infinity, delay: 2 }} 
          className="absolute bottom-10 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl"
        ></motion.div>
      </div>

      {/* Signup Card */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full mx-4 relative z-10"
      >
        <motion.div 
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold/20 to-purple/20 blur-3xl pointer-events-none"
        ></motion.div>

        <motion.div className="glass p-8 rounded-2xl border border-gold/30 relative backdrop-blur-xl">
          {/* Header */}
          <motion.div custom={0} variants={itemVariants} initial="hidden" animate="visible" className="mb-8">
            <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity }} className="text-5xl mb-4">
              🌟
            </motion.div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold to-purple mb-2">
              Join the Magic
            </h1>
            <p className="text-gray-400">Begin your cosmic journey today</p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3"
            >
              <span className="text-xl">⚠️</span>
              <p className="text-red-200 text-sm">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            {/* Name Field */}
            <motion.div custom={1} variants={itemVariants} initial="hidden" animate="visible">
              <label className="block text-sm text-gray-300 mb-2 font-semibold">Full Name</label>
              <motion.div
                animate={{ scale: focusedField === 'name' ? 1.02 : 1 }}
                className="relative"
              >
                <input 
                  required 
                  type="text" 
                  placeholder="Your full name"
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full p-4 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all placeholder-gray-600"
                />
                <motion.div
                  animate={{ width: focusedField === 'name' ? '100%' : '0%' }}
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gold to-purple rounded-b-lg"
                ></motion.div>
              </motion.div>
            </motion.div>

            {/* Email Field */}
            <motion.div custom={2} variants={itemVariants} initial="hidden" animate="visible">
              <label className="block text-sm text-gray-300 mb-2 font-semibold">Email Address</label>
              <motion.div
                animate={{ scale: focusedField === 'email' ? 1.02 : 1 }}
                className="relative"
              >
                <input 
                  required 
                  type="email" 
                  placeholder="you@example.com"
                  value={email} 
                  onChange={e => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full p-4 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all placeholder-gray-600"
                />
                <motion.div
                  animate={{ width: focusedField === 'email' ? '100%' : '0%' }}
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gold to-purple rounded-b-lg"
                ></motion.div>
              </motion.div>
            </motion.div>

            {/* Password Field */}
            <motion.div custom={3} variants={itemVariants} initial="hidden" animate="visible">
              <label className="block text-sm text-gray-300 mb-2 font-semibold">Password</label>
              <motion.div
                animate={{ scale: focusedField === 'password' ? 1.02 : 1 }}
                className="relative"
              >
                <input 
                  required 
                  type="password" 
                  placeholder="••••••••"
                  value={password} 
                  onChange={e => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full p-4 rounded-lg bg-transparent border border-purple/50 focus:border-gold focus:outline-none transition-all placeholder-gray-600"
                />
                <motion.div
                  animate={{ width: focusedField === 'password' ? '100%' : '0%' }}
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gold to-purple rounded-b-lg"
                ></motion.div>
              </motion.div>
            </motion.div>

            {/* Submit Button */}
            <motion.button 
              custom={4} 
              variants={itemVariants} 
              initial="hidden" 
              animate="visible"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-4 rounded-lg gold-gradient font-semibold text-lg disabled:opacity-50 transition-all mt-6 relative overflow-hidden group"
            >
              <motion.div
                animate={{ x: loading ? [0, 400] : -400 }}
                transition={{ duration: 0.6, repeat: loading ? Infinity : 0 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              ></motion.div>
              {loading ? (
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                  ⚡ Creating Account...
                </motion.span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  ✨ Create Account
                </span>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <motion.div custom={5} variants={itemVariants} initial="hidden" animate="visible" className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-purple/30 to-transparent"></div>
            <span className="text-xs text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gradient-to-l from-purple/30 to-transparent"></div>
          </motion.div>

          {/* Login Link */}
          <motion.div custom={6} variants={itemVariants} initial="hidden" animate="visible" className="text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="text-gold font-semibold hover:text-yellow-300 transition-colors relative group"
              >
                Sign In
                <motion.span 
                  animate={{ scaleX: [0, 1, 0] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gold to-purple origin-left"
                ></motion.span>
              </Link>
            </p>
          </motion.div>

          {/* Footer Accent */}
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent rounded-b-2xl"
          ></motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
