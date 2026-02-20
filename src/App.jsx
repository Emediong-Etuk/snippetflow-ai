import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Loader2 } from 'lucide-react'
import Header from './components/Header'
import InputSection from './components/InputSection'
import OutputTabs from './components/OutputTabs'
import { transformContent } from './services/contentTransformer'

function App() {
  const [input, setInput] = useState('')
  const [outputs, setOutputs] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!input.trim()) return

    setIsGenerating(true)
    
    // Simulate API delay for realistic UX
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const transformed = transformContent(input)
    setOutputs(transformed)
    setIsGenerating(false)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Hero Section */}
          <div className="text-center space-y-4 mb-12">
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Transform Ideas into Engaging Content
            </motion.h1>
            <motion.p 
              className="text-slate-400 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Turn your raw thoughts into polished social media posts for LinkedIn, X, and newsletters — instantly.
            </motion.p>
          </div>

          {/* Input Section */}
          <InputSection 
            input={input}
            setInput={setInput}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          {/* Output Section */}
          <AnimatePresence mode="wait">
            {isGenerating && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-16 space-y-4"
              >
                <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
                <p className="text-slate-400 text-lg">Crafting your content...</p>
              </motion.div>
            )}

            {!isGenerating && outputs && (
              <motion.div
                key="outputs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4 }}
              >
                <OutputTabs outputs={outputs} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!isGenerating && !outputs && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center py-16"
            >
              <Sparkles className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">
                Paste your ideas above and click Generate to see the magic happen
              </p>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  )
}

export default App