import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

function InputSection({ input, setInput, onGenerate, isGenerating }) {
  return (
    <motion.div
      className="bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-2xl"
      whileHover={{ borderColor: 'rgb(71, 85, 105)' }}
      transition={{ duration: 0.2 }}
    >
      <label 
        htmlFor="raw-input" 
        className="block text-lg font-semibold text-slate-200 mb-3"
      >
        Raw Thought or Bullet Points
      </label>
      
      <textarea
        id="raw-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your messy ideas here...&#10;&#10;Example:&#10;- Launched new AI feature&#10;- Increased user engagement by 40%&#10;- Got amazing feedback from customers&#10;- Planning to scale this across platform"
        className="w-full h-64 bg-slate-800 text-slate-100 rounded-xl px-4 py-3 border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none placeholder:text-slate-500 transition-all"
        disabled={isGenerating}
      />
      
      <div className="flex items-center justify-between mt-6">
        <p className="text-sm text-slate-500">
          {input.length} characters
        </p>
        
        <motion.button
          onClick={onGenerate}
          disabled={!input.trim() || isGenerating}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 hover:shadow-xl hover:scale-105 transition-all"
          whileHover={{ scale: input.trim() && !isGenerating ? 1.05 : 1 }}
          whileTap={{ scale: input.trim() && !isGenerating ? 0.98 : 1 }}
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate Platform Snippets</span>
        </motion.button>
      </div>
    </motion.div>
  )
}

export default InputSection