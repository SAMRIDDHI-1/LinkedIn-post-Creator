import type { PostOption, Tone } from '../types/post';

const postTemplates = {
  professional: {
    hooks: [
      "After {years} years in {industry}, here's what I've learned:",
      "The most successful {professionals} share these {number} traits:",
      "Here's why {controversial_opinion} in {industry}:",
    ],
    conclusions: [
      "What strategies have worked best in your experience?",
      "I'd love to hear your thoughts in the comments.",
      "What would you add to this list?",
    ]
  },
  casual: {
    hooks: [
      "Let me tell you about the time I {action}:",
      "Plot twist: {unexpected_insight}",
      "Can we talk about {topic} for a second?",
    ],
    conclusions: [
      "Anyone else relate to this? 😅",
      "Drop your thoughts below - I'm curious!",
      "What's your take on this?",
    ]
  },
  inspirational: {
    hooks: [
      "Your biggest setback might be your greatest comeback in disguise.",
      "Every expert was once a beginner who refused to give up.",
      "The difference between ordinary and extraordinary is often just persistence.",
    ],
    conclusions: [
      "Keep pushing forward - your breakthrough is closer than you think! 💪",
      "What challenge are you turning into your next opportunity?",
      "Remember: every step forward, no matter how small, is progress.",
    ]
  },
  educational: {
    hooks: [
      "Here are {number} {topic} mistakes I see {professionals} make:",
      "Breaking down {complex_topic} into {number} simple steps:",
      "The {number}-step framework that transformed my {area}:",
    ],
    conclusions: [
      "Which of these will you implement first?",
      "What questions do you have about {topic}?",
      "Save this post for future reference and share it with someone who needs to see it!",
    ]
  }
};

const hashtagCategories = {
  business: {
    broad: ['Business', 'Entrepreneurship', 'Leadership'],
    niche: ['StartupLife', 'BusinessStrategy', 'SMBusiness'],
    specific: ['B2BMarketing', 'StartupGrowth', 'BusinessDevelopment']
  },
  technology: {
    broad: ['Technology', 'Innovation', 'DigitalTransformation'],
    niche: ['TechTrends', 'SoftwareDevelopment', 'DataScience'],
    specific: ['MachineLearning', 'CloudComputing', 'CyberSecurity']
  },
  career: {
    broad: ['Career', 'ProfessionalDevelopment', 'Success'],
    niche: ['CareerGrowth', 'JobSearch', 'NetworkingTips'],
    specific: ['RemoteWork', 'CareerTransition', 'WorkLifeBalance']
  },
  marketing: {
    broad: ['Marketing', 'DigitalMarketing', 'ContentMarketing'],
    niche: ['SocialMediaMarketing', 'SEO', 'BrandBuilding'],
    specific: ['LinkedInMarketing', 'ContentStrategy', 'InfluencerMarketing']
  }
};

function generateHashtags(topic: string): string[] {
  const topicLower = topic.toLowerCase();
  let selectedCategory = hashtagCategories.business; // default

  if (topicLower.includes('tech') || topicLower.includes('ai') || topicLower.includes('software')) {
    selectedCategory = hashtagCategories.technology;
  } else if (topicLower.includes('career') || topicLower.includes('job') || topicLower.includes('work')) {
    selectedCategory = hashtagCategories.career;
  } else if (topicLower.includes('marketing') || topicLower.includes('brand') || topicLower.includes('content')) {
    selectedCategory = hashtagCategories.marketing;
  }

  const hashtags = [
    selectedCategory.broad[Math.floor(Math.random() * selectedCategory.broad.length)],
    selectedCategory.niche[Math.floor(Math.random() * selectedCategory.niche.length)],
    selectedCategory.niche[Math.floor(Math.random() * selectedCategory.niche.length)],
    selectedCategory.specific[Math.floor(Math.random() * selectedCategory.specific.length)],
  ];

  // Remove duplicates and return 4 unique hashtags
  return [...new Set(hashtags)].slice(0, 4);
}

function generatePostContent(topic: string, tone: Tone, angle: string): string {
  const templates = postTemplates[tone];
  
  switch (angle) {
    case 'story':
      return generateStoryPost(topic, tone);
    case 'list':
      return generateListPost(topic, tone);
    case 'insight':
      return generateInsightPost(topic, tone);
    default:
      return generateStoryPost(topic, tone);
  }
}

function generateStoryPost(topic: string, tone: Tone): string {
  const stories = {
    professional: `Last quarter, our team faced a major challenge with ${topic}.\n\nHere's what we learned:\n\n→ The problem wasn't what we initially thought\n→ Sometimes you need to step back to move forward\n→ The best solutions often come from unexpected places\n\nThe result? We not only solved the issue but discovered a better approach that improved our entire process.\n\nThe lesson: Challenges aren't roadblocks—they're redirections toward better solutions.`,
    casual: `Okay, story time! 📚\n\nSo I was dealing with ${topic} recently, and let me tell you—it was a journey.\n\nFirst attempt: Complete failure. (We've all been there, right?)\nSecond attempt: Better, but still not quite there.\nThird time: Finally cracked the code! 🎉\n\nThe key insight? Sometimes the "obvious" solution isn't the right one. The breakthrough came when I stopped overthinking and started experimenting.\n\nAnyone else have those "aha!" moments that seem obvious in hindsight?`,
    inspirational: `Your relationship with ${topic} will define your next level of success.\n\nI used to think it was just another skill to check off the list. I was wrong.\n\nIt's not about perfection—it's about progression.\nIt's not about having all the answers—it's about asking better questions.\nIt's not about avoiding failure—it's about learning faster.\n\nEvery expert in this field started exactly where you are now. The only difference? They kept going when it got difficult.\n\nYour breakthrough is one decision away. Make it today. 💪`,
    educational: `Let's break down ${topic} into actionable steps:\n\n🎯 Step 1: Start with the foundation\nUnderstand the core principles before diving into advanced techniques.\n\n📊 Step 2: Measure what matters\nIdentify the key metrics that actually drive results.\n\n🔄 Step 3: Iterate and optimize\nSmall improvements compound into significant gains over time.\n\n💡 Step 4: Share your learnings\nTeaching others reinforces your own understanding.\n\nThe secret isn't in perfecting each step—it's in consistently executing all four.`
  };

  return stories[tone];
}

function generateListPost(topic: string, tone: Tone): string {
  const lists = {
    professional: `5 critical insights about ${topic} that changed my perspective:\n\n1️⃣ Quality trumps quantity every single time\nFocus on excellence in fewer areas rather than mediocrity in many.\n\n2️⃣ Systems beat goals\nGood processes consistently produce good outcomes.\n\n3️⃣ Feedback is your fastest teacher\nSeek it early, often, and from diverse sources.\n\n4️⃣ Consistency compounds\nSmall daily actions create remarkable long-term results.\n\n5️⃣ Adaptation is non-negotiable\nWhat got you here won't necessarily get you there.\n\nWhich of these resonates most with your experience?`,
    casual: `Things nobody tells you about ${topic}: 🤔\n\n→ It's messier than it looks on social media\n→ The "overnight success" took 3+ years\n→ Most advice doesn't fit your specific situation\n→ The hardest part isn't the technical stuff—it's the mindset\n→ Everyone's winging it more than they admit\n\nHonestly? That last point was the most liberating for me. Once I realized that even the "experts" are constantly learning and adapting, I stopped waiting for permission to start.\n\nWhat's one thing you wish someone had told you when you started?`,
    inspirational: `3 truths about ${topic} that will accelerate your growth:\n\n🌟 Truth #1: Your current limitations are temporary\nWhat feels impossible today becomes tomorrow's foundation.\n\n⚡ Truth #2: Progress isn't always visible\nThe most important growth happens beneath the surface.\n\n🎯 Truth #3: You're capable of more than you realize\nYour potential expands every time you push past comfort.\n\nI've watched countless people transform their lives by embracing these principles. The question isn't whether you can—it's when you will.\n\nWhat's one small step you can take today?`,
    educational: `Master ${topic} with this proven framework:\n\n📚 Phase 1: Learn (20% of your time)\n• Study best practices\n• Analyze successful examples\n• Understand the fundamentals\n\n🛠️ Phase 2: Practice (60% of your time)\n• Start with small projects\n• Focus on repetition over perfection\n• Document your learnings\n\n🔄 Phase 3: Teach (20% of your time)\n• Share your insights\n• Mentor others\n• Create content\n\nThis 20-60-20 split ensures continuous growth while building expertise.\n\nWhat phase are you focusing on right now?`
  };

  return lists[tone];
}

function generateInsightPost(topic: string, tone: Tone): string {
  const insights = {
    professional: `Counter-intuitive truth about ${topic}:\n\nThe companies that excel aren't necessarily the ones with the most resources—they're the ones with the clearest focus.\n\nI've observed this pattern across industries:\n\n• They say "no" to good opportunities to say "yes" to great ones\n• They invest deeply in fewer initiatives rather than spreading thin\n• They measure success differently than their competitors\n\nThe result? While others chase every trend, they master their chosen domain.\n\nThis principle applies whether you're building a team, developing a product, or advancing your career.\n\nWhat are you saying "no" to in order to say "yes" to what matters most?`,
    casual: `Plot twist about ${topic}: 🌪️\n\nThe thing everyone thinks is the hardest part? It's actually the easy part.\n\nThe REAL challenge? The boring, unsexy work that happens behind the scenes.\n\n• The daily habits nobody sees\n• The small decisions that compound\n• The persistence when motivation fades\n\nI used to think success was about the big moments, the breakthrough insights, the viral content.\n\nTurns out, it's about showing up consistently, especially when you don't feel like it.\n\nWhat's your "boring but essential" habit that's moving the needle?`,
    inspirational: `Your approach to ${topic} reveals everything about your future success.\n\nHere's what I've learned from studying high achievers:\n\nThey don't wait for perfect conditions—they create momentum.\nThey don't avoid difficult conversations—they lean into them.\nThey don't hide their failures—they leverage them.\n\nThe difference isn't talent, resources, or luck.\n\nIt's their willingness to stay in the arena when others retreat to the sidelines.\n\nEvery setback becomes setup. Every challenge becomes growth. Every "no" becomes redirection toward a better "yes."\n\nThe arena is calling. Will you answer? 🚀`,
    educational: `The ${topic} landscape is changing faster than most realize.\n\nHere's what the data shows:\n\n📈 Trend 1: Personalization is becoming table stakes\nGeneric approaches are losing effectiveness across all sectors.\n\n🔍 Trend 2: Speed-to-value expectations are accelerating\nUsers want immediate impact, not lengthy onboarding processes.\n\n🤝 Trend 3: Community-driven solutions are outperforming top-down strategies\nPeer influence now trumps traditional authority.\n\nThe organizations adapting to these shifts are seeing 3x better results than those stuck in old patterns.\n\nKey takeaway: Evolution isn't optional—it's survival.\n\nHow is your organization adapting to these changes?`
  };

  return insights[tone];
}

export function generatePosts(topic: string, tone: Tone): PostOption[] {
  const angles = ['story', 'list', 'insight'];
  
  return angles.map(angle => ({
    content: generatePostContent(topic, tone, angle),
    hashtags: generateHashtags(topic)
  }));
}