import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Twitter, Mail } from 'lucide-react'
import OutputCard from './OutputCard'

function OutputTabs({ outputs }) {
  const [activeTab, setActiveTab] = useState('linkedin')

  const tabs = [
    { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, content: outputs.linkedin },
    { id: 'twitter', label: 'X (Twitter)', icon: Twitter, content: outputs.twitter },
    { id: 'newsletter', label: 'Newsletter', icon: Mail, content: outputs.newsletter }
  ]

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-3 bg-slate-900 p-2 rounded-xl border border-slate-800">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[140px] flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all relative ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"
                  transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                />
              )}
              <Icon className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <OutputCard
          platform={activeTab}
          content={tabs.find(t => t.id === activeTab).content}
        />
      </motion.div>

      {/* Alternative: Grid Layout (uncomment to use instead of tabs) */}
      {/* <div className="grid md:grid-cols-3 gap-6">
        {tabs.map((tab) => (
          <OutputCard
            key={tab.id}
            platform={tab.id}
            icon={tab.icon}
            label={tab.label}
            content={tab.content}
          />
        ))}
      </div> */}
    </div>
  )
}

export default OutputTabs