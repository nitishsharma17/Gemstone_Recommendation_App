import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Recommend from './pages/Recommend'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import { motion } from 'framer-motion'

export default function App() {
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null

  return (
    <div className="min-h-screen">
      <nav className="w-full py-4 px-6 flex justify-between items-center">
        <Link to="/" className="text-gold font-bold text-xl">GemStone AI Advisor</Link>
        <div className="space-x-4">
          <Link to="/recommend" className="px-4 py-2 rounded-md gold-gradient text-sm">Recommend</Link>
          {user ? (
            <>
              <span className="text-sm text-gray-300">{user.name}</span>
              <Link to="/dashboard" className="px-4 py-2 rounded-md border text-sm">Dashboard</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 rounded-md border text-sm">Login</Link>
              <Link to="/signup" className="px-4 py-2 rounded-md gold-gradient text-sm">Sign Up</Link>
            </>
          )}
        </div>
      </nav>

      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recommend" element={<Recommend />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>
      </motion.main>
    </div>
  )
}
