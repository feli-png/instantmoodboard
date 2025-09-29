interface ColorSwatch {
  hex: string;
  name: string;
}

export function generateColorPalette(keywords: string[]): ColorSwatch[] {
  // Color associations based on keywords
  const colorMaps: Record<string, string[]> = {
    'ethereal': ['#E6F3FF', '#B8C5FF', '#9BB8FF'],
    'aquatic': ['#2E5077', '#4DA6AB', '#87CEEB'],
    'oceanic': ['#006994', '#4FC3F7', '#81D4FA'],
    'deep': ['#1565C0', '#1976D2', '#1E88E5'],
    'serene': ['#E8F5E8', '#C8E6C9', '#A5D6A7'],
    'mystical': ['#6A1B9A', '#8E24AA', '#AB47BC'],
    'futuristic': ['#263238', '#37474F', '#455A64'],
    'urban': ['#424242', '#616161', '#757575'],
    'modern': ['#212121', '#424242', '#BDBDBD'],
    'warm': ['#FF8A65', '#FFAB91', '#FFCCBC'],
    'cozy': ['#8D6E63', '#A1887F', '#BCAAA4'],
    'vintage': ['#8BC34A', '#9CCC65', '#AED581'],
    'tropical': ['#FF7043', '#FF8A65', '#FFAB91'],
    'vibrant': ['#E91E63', '#FF5722', '#FF9800'],
    'lush': ['#388E3C', '#4CAF50', '#66BB6A'],
    'industrial': ['#424242', '#616161', '#90A4AE'],
    'metallic': ['#78909C', '#90A4AE', '#B0BEC5'],
    'elegant': ['#4A148C', '#6A1B9A', '#8E24AA'],
    'soft': ['#F8BBD9', '#F48FB1', '#F06292'],
    'golden': ['#B8860B', '#DAA520', '#FFD700']
  };

  const baseColors: string[] = [];
  const usedColors = new Set<string>();

  // Extract colors based on keywords with randomization
  const shuffledKeywords = [...keywords].sort(() => Math.random() - 0.5);
  shuffledKeywords.forEach(keyword => {
    const keywordLower = keyword.toLowerCase();
    if (colorMaps[keywordLower]) {
      // Shuffle the colors for this keyword to add randomness
      const shuffledColors = [...colorMaps[keywordLower]].sort(() => Math.random() - 0.5);
      shuffledColors.forEach(color => {
        if (!usedColors.has(color) && baseColors.length < 4) {
          baseColors.push(color);
          usedColors.add(color);
        }
      });
    }
  });

  // Fill remaining slots with random complementary colors
  while (baseColors.length < 5) {
    const fallbackColors = ['#2E5077', '#4DA6AB', '#87CEEB', '#E6F3FF', '#B8860B', '#FF6B35', '#F7931E', '#FFD23F', '#06FFA5', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
    // Randomly select from fallback colors instead of sequential order
    let attempts = 0;
    while (attempts < 50) { // Prevent infinite loop
      const randomIndex = Math.floor(Math.random() * fallbackColors.length);
      const color = fallbackColors[randomIndex];
      if (!usedColors.has(color)) {
        baseColors.push(color);
        usedColors.add(color);
        break;
      }
      attempts++;
    }
    
    // If we still haven't found a unique color, break to avoid infinite loop
    if (attempts >= 50) break;
  }

  // Generate color names with some variation
  const colorNames = [
    'Primary Deep',
    'Secondary Bold', 
    'Accent Light',
    'Highlight Soft',
    'Contrast Warm'
  ];

  return baseColors.map((hex, index) => ({
    hex,
    name: colorNames[index] || `Color ${index + 1}`
  }));
}

// Helper function to ensure color contrast
export function ensureReadableContrast(backgroundColor: string, textColor: string): string {
  // Simple luminance calculation for basic contrast checking
  function getLuminance(hex: string): number {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  const bgLuminance = getLuminance(backgroundColor);
  const textLuminance = getLuminance(textColor);
  
  // If contrast is too low, return a high contrast alternative
  if (Math.abs(bgLuminance - textLuminance) < 128) {
    return bgLuminance > 127 ? '#000000' : '#FFFFFF';
  }
  
  return textColor;
}
