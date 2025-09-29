interface UnsplashImage {
  id: string;
  urls: {
    regular: string;
    small: string;
  };
  alt_description: string | null;
  description: string | null;
  user: {
    name: string;
  };
}

export async function fetchImagesFromUnsplash(keywords: string[], count: number = 4): Promise<Array<{ url: string; description: string }>> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY || process.env.VITE_UNSPLASH_ACCESS_KEY;
  
  if (!accessKey) {
    console.warn('Unsplash API key not found, returning placeholder images');
    return generatePlaceholderImages(keywords, count);
  }

  try {
    const searchQuery = keywords.join(' ');
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchQuery)}&per_page=${count}&orientation=landscape`,
      {
        headers: {
          'Authorization': `Client-ID ${accessKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();
    const images: UnsplashImage[] = data.results || [];

    if (images.length === 0) {
      return generatePlaceholderImages(keywords, count);
    }

    return images.map(img => ({
      url: img.urls.regular,
      description: img.alt_description || img.description || `${keywords.join(' ')} inspiration`,
    }));
  } catch (error) {
    console.error('Unsplash API error:', error);
    return generatePlaceholderImages(keywords, count);
  }
}

function generatePlaceholderImages(keywords: string[], count: number): Array<{ url: string; description: string }> {
  // Use Unsplash's source API as fallback for demonstration
  const keywordString = keywords.join(',');
  const randomSeed = Math.floor(Math.random() * 10000); // Add randomness for shuffle functionality
  return Array.from({ length: count }, (_, index) => ({
    url: `https://source.unsplash.com/800x600/?${keywordString}&${randomSeed}&${index}`,
    description: `${keywords.join(' ')} inspiration ${index + 1}`,
  }));
}
