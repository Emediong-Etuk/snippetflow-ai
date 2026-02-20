import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'

function OutputCard({ platform, content }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const platformStyles = {
    linkedin: {
      bg: 'from-blue-600/10 to-blue-700/10',
      border: 'border-blue-600/30',
      button: 'from-blue-600 to-blue-700'
    },
    twitter: {
      bg: 'from-sky-600/10 to-sky-700/10',
      border: 'border-sky-600/30',
      button: 'from-sky-600 to-sky-700'
    },
    newsletter: {
      bg: 'from-purple-600/10 to-purple-700/10',
      border: 'border-purple-600/30',
      button: 'from-purple-600 to-purple-700'
    }
  }

  const styles = platformStyles[platform]

  return (
    <motion.div
      className={`bg-gradient-to-br ${styles.bg} rounded-2xl p-6 border ${styles.border} shadow-xl`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-slate-100 capitalize">
          {platform === 'twitter' ? 'X (Twitter)' : platform}
        </h3>
        
        <motion.button
          onClick={handleCopy}
          className={`px-4 py-2 bg-gradient-to-r ${styles.button} text-white font-medium rounded-lg shadow-md flex items-center space-x-2 hover:shadow-lg transition-all`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span className="text-sm">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="text-sm">Copy</span>
            </>
          )}
        </motion.button>
      </div>

      <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50">
        <pre className="text-slate-200 text-sm whitespace-pre-wrap font-normal leading-relaxed">
          {content}
        </pre>
      </div>
    </motion.div>
  )
}

export default OutputCard