/**
 * Content Transformation Engine
 * Transforms raw input into platform-specific formats
 */

export function transformContent(rawInput) {
  const cleanedInput = rawInput.trim()
  
  return {
    linkedin: generateLinkedInPost(cleanedInput),
    twitter: generateTwitterThread(cleanedInput),
    newsletter: generateNewsletterSummary(cleanedInput)
  }
}

function generateLinkedInPost(input) {
  // Extract key points from input
  const points = extractKeyPoints(input)
  
  // Build professional LinkedIn post
  let post = '🚀 Exciting Update!\n\n'
  
  if (points.length > 0) {
    points.forEach((point, index) => {
      if (index === 0) {
        post += `${point}\n\n`
      } else {
        post += `✓ ${point}\n`
      }
    })
  } else {
    // If no bullet points detected, format as paragraphs
    const sentences = input.split(/[.!?]+/).filter(s => s.trim())
    post += sentences.join('. ').trim() + '.\n'
  }
  
  post += '\n'
  
  // Add relevant hashtags
  const hashtags = generateHashtags(input)
  post += hashtags.slice(0, 3).map(tag => `#${tag}`).join(' ')
  
  return post
}

function generateTwitterThread(input) {
  // Extract key points
  const points = extractKeyPoints(input)
  
  let thread = ''
  
  if (points.length > 1) {
    // Multi-tweet thread
    thread = `🧵 Thread (1/${points.length + 1})\n\n`
    thread += points[0] + '\n\n'
    
    points.slice(1).forEach((point, index) => {
      thread += `(${index + 2}/${points.length + 1}) ${point}\n\n`
    })
  } else {
    // Single compelling tweet
    const hook = createHook(input)
    thread = `${hook}\n\n${points[0] || input.substring(0, 240)}`
  }
  
  return thread.trim()
}

function generateNewsletterSummary(input) {
  const points = extractKeyPoints(input)
  
  let newsletter = 'Hi there! 👋\n\n'
  newsletter += 'Here\'s what\'s new:\n\n'
  
  if (points.length > 0) {
    points.forEach((point) => {
      newsletter += `• ${point}\n`
    })
  } else {
    newsletter += input + '\n'
  }
  
  newsletter += '\nThanks for reading!\n\n'
  newsletter += 'Best,\nYour Team'
  
  return newsletter
}

function extractKeyPoints(text) {
  // Check for bullet points
  const bulletMatches = text.match(/^[\s]*[-•*]\s*(.+)$/gm)
  
  if (bulletMatches && bulletMatches.length > 0) {
    return bulletMatches.map(line => 
      line.replace(/^[\s]*[-•*]\s*/, '').trim()
    )
  }
  
  // Check for numbered points
  const numberedMatches = text.match(/^\d+[.)]\s*(.+)$/gm)
  
  if (numberedMatches && numberedMatches.length > 0) {
    return numberedMatches.map(line =>
      line.replace(/^\d+[.)]\s*/, '').trim()
    )
  }
  
  // Split by sentences if no bullets
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10)
  return sentences.map(s => s.trim()).slice(0, 5)
}

function createHook(text) {
  const hooks = [
    '🔥 Hot take:',
    '💡 Here\'s something interesting:',
    '🚀 Big news:',
    '⚡ Quick insight:',
    '🎯 Key learning:'
  ]
  
  // Simple random selection for demo
  return hooks[Math.floor(Math.random() * hooks.length)]
}

function generateHashtags(text) {
  const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'its', 'our', 'their'])
  
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 4 && !commonWords.has(word))
  
  const wordFreq = {}
  words.forEach(word => {
    wordFreq[word] = (wordFreq[word] || 0) + 1
  })
  
  const topWords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word.charAt(0).toUpperCase() + word.slice(1))
  
  // Add some default relevant tags if not enough found
  const defaultTags = ['Growth', 'Innovation', 'Success', 'Business', 'Tech']
  
  return [...topWords, ...defaultTags].slice(0, 5)
}