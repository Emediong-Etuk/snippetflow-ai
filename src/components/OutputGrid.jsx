import React from 'react'
import { motion } from 'framer-motion'
import OutputCard from './OutputCard'
import { Linkedin, Twitter, Mail } from 'lucide-react'

function OutputGrid({ outputs }) {
  const platforms = [
    {
      id: 'linkedin',
      title: 'LinkedIn',
      icon: Linkedin,
      content: outputs.linkedin,
      color: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-400'
    },
    {
      id: 'twitter',
      title: 'X (Twitter)',
      icon: Twitter,
      content: outputs.twitter,
      color: 'from-slate-400 to-slate-500',
      iconBg: 'bg-slate-500/10',
      iconColor: 'text-slate-300'
    },
    {
      id: 'newsletter',
      title: 'Weekly Newsletter',
      icon: Mail,
      content: outputs.newsletter,
      color: 'from-violet-500 to-fuchsia-500',
      iconBg: 'bg-violet-500/10',
      iconColor: 'text-violet-400'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {platforms.map((platform, index) => (
        <motion.div
          key={platform.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <OutputCard platform={platform} />
        </motion.div>
      ))}
    </div>
  )
}

export default OutputGrid