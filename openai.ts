import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY || "your-api-key-here" 
});

export async function generateKeywordsFromVibe(vibeInput: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert in design and aesthetics. Convert user input into 3-5 distinct adjective/mood keywords that capture the essence of their vision. Respond with JSON in this format: { 'keywords': ['keyword1', 'keyword2', 'keyword3', 'keyword4', 'keyword5'] }"
        },
        {
          role: "user",
          content: `Convert this vibe description into mood keywords: "${vibeInput}"`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || '{"keywords": []}');
    return result.keywords || [];
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback keyword generation
    return generateFallbackKeywords(vibeInput);
  }
}

export async function generateRandomVibe(): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Generate a creative, unique vibe description for a moodboard. It should be 2-4 words that evoke a specific aesthetic or atmosphere. Examples: 'tropical disco', 'industrial loft', 'dreamy underwater city', 'vintage parisian cafe'. Respond with JSON in this format: { 'vibe': 'your generated vibe' }"
        },
        {
          role: "user",
          content: "Generate a random, creative vibe description for a moodboard."
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || '{"vibe": "modern minimalist"}');
    return result.vibe || "modern minimalist";
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback random vibes
    const fallbackVibes = [
      "tropical disco",
      "industrial loft", 
      "futuristic neon cityscape",
      "minimalist scandinavian home",
      "cyberpunk underground",
      "rustic mountain cabin",
      "art deco glamour",
      "bohemian desert oasis",
      "steampunk laboratory", 
      "zen japanese garden",
      "retro american diner",
      "gothic cathedral mood",
      "space age lounge",
      "moroccan marketplace",
      "underwater coral city",
      "arctic ice palace"
    ];
    return fallbackVibes[Math.floor(Math.random() * fallbackVibes.length)];
  }
}

function generateFallbackKeywords(vibeInput: string): string[] {
  const keywordMap: Record<string, string[]> = {
    'dreamy': ['ethereal', 'soft', 'mystical', 'serene', 'floating'],
    'underwater': ['aquatic', 'fluid', 'deep', 'oceanic', 'submerged'],
    'city': ['urban', 'architectural', 'metropolitan', 'structured', 'modern'],
    'cozy': ['warm', 'intimate', 'comfortable', 'inviting', 'snug'],
    'futuristic': ['sleek', 'technological', 'innovative', 'minimalist', 'metallic'],
    'vintage': ['nostalgic', 'classic', 'timeless', 'aged', 'elegant'],
    'tropical': ['vibrant', 'lush', 'exotic', 'colorful', 'natural'],
    'industrial': ['raw', 'metallic', 'utilitarian', 'exposed', 'angular']
  };

  const words = vibeInput.toLowerCase().split(' ');
  const foundKeywords: string[] = [];
  
  words.forEach(word => {
    if (keywordMap[word]) {
      foundKeywords.push(...keywordMap[word].slice(0, 2));
    }
  });

  if (foundKeywords.length === 0) {
    foundKeywords.push('modern', 'elegant', 'inspiring', 'creative');
  }

  return foundKeywords.slice(0, 5);
}
