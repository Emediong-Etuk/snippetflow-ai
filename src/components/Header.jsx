import React from 'react'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

function Header() {
  return (
    <motion.header 
      className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">SnippetFlow AI</h1>
              <p className="text-xs text-slate-500">Content Transformation Engine</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline-block px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full border border-slate-700">
              Beta v1.0
            </span>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header