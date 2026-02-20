export function transformContent(rawText) {
  const lines = rawText.trim().split('\n').filter(line => line.trim())
  
  // Extract key points from bullet points or paragraphs
  const keyPoints = lines
    .map(line => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(line => line.length > 0)

  return {
    linkedin: generateLinkedIn(keyPoints, rawText),
    twitter: generateTwitterThread(keyPoints, rawText),
    newsletter: generateNewsletter(keyPoints, rawText)
  }
}

function generateLinkedIn(keyPoints, rawText) {
  const mainPoint = keyPoints[0] || 'Today I learned something valuable'
  const supportingPoints = keyPoints.slice(1, 4)
  
  let post = `${mainPoint}\n\n`
  
  if (supportingPoints.length > 0) {
    post += `Here's what I discovered:\n\n`
    supportingPoints.forEach((point, index) => {
      post += `${index + 1}. ${point}\n`
    })
    post += '\n'
  }
  
  post += `This journey has taught me the importance of continuous learning and sharing knowledge with the community.\n\n`
  
  // Generate relevant hashtags
  const hashtags = generateHashtags(rawText)
  post += hashtags.slice(0, 3).map(tag => `#${tag}`).join(' ')
  
  return post
}

function generateTwitterThread(keyPoints, rawText) {
  const tweets = []
  const mainPoint = keyPoints[0] || 'Today I learned something valuable'
  
  // Hook tweet
  tweets.push(`🧵 ${mainPoint}\n\nHere's what I learned (thread):`)
  
  // Supporting tweets
  keyPoints.slice(1, 4).forEach((point, index) => {
    tweets.push(`${index + 2}/ ${point}`)
  })
  
  // Closing tweet
  tweets.push(`${tweets.length + 1}/ The key takeaway: Every experience is an opportunity to grow and share knowledge with others.`)
  
  return tweets.map((tweet, index) => `${tweet}`).join('\n\n')
}

function generateNewsletter(keyPoints, rawText) {
  const mainPoint = keyPoints[0] || 'This week brought valuable insights'
  const supportingPoints = keyPoints.slice(1, 3)
  
  let newsletter = `Hi there! 👋\n\n`
  newsletter += `${mainPoint}\n\n`
  
  if (supportingPoints.length > 0) {
    newsletter += `Quick highlights:\n\n`
    supportingPoints.forEach(point => {
      newsletter += `• ${point}\n`
    })
    newsletter += '\n'
  }
  
  newsletter += `I hope you find these insights helpful. Feel free to reply with your thoughts!\n\n`
  newsletter += `Until next time,\n`
  newsletter += `Your friend`
  
  return newsletter
}

function generateHashtags(text) {
  const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during'])
  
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
  
  // Add some common professional hashtags
  const defaultHashtags = ['Learning', 'Growth', 'Tech', 'Innovation', 'ProductDevelopment']
  
  return [...new Set([...topWords, ...defaultHashtags])].slice(0, 5)
}