import React from 'react'
import { motion } from 'framer-motion'

export default function Loader(){
  return (
    <motion.div animate={{ rotate: 360 }} transition={{ loop: Infinity, duration: 1 }} className="w-10 h-10 border-4 border-t-gold border-gray-700 rounded-full"></motion.div>
  )
}
