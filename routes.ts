import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMoodboardSchema } from "@shared/schema";
import { generateKeywordsFromVibe, generateRandomVibe } from "./services/openai";
import { fetchImagesFromUnsplash } from "./services/unsplash";
import { generateColorPalette } from "./services/colorGenerator";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate moodboard from vibe input
  app.post("/api/moodboards/generate", async (req, res) => {
    try {
      const { vibeInput } = req.body;
      
      if (!vibeInput || typeof vibeInput !== 'string') {
        return res.status(400).json({ message: "Vibe input is required" });
      }

      // Generate keywords using OpenAI
      const keywords = await generateKeywordsFromVibe(vibeInput);
      
      // Generate color palette
      const colorPalette = generateColorPalette(keywords);
      
      // Fetch images from Unsplash
      const images = await fetchImagesFromUnsplash(keywords, 4);
      
      // Generate typography suggestions
      const typography = generateTypographySuggestions(keywords);
      
      const moodboardData = {
        vibeInput,
        keywords,
        colorPalette,
        images,
        typography
      };

      const validatedData = insertMoodboardSchema.parse(moodboardData);
      const moodboard = await storage.createMoodboard(validatedData);
      
      res.json({ moodboard });
    } catch (error) {
      console.error('Error generating moodboard:', error);
      res.status(500).json({ message: "Failed to generate moodboard" });
    }
  });

  // Shuffle existing moodboard (new colors and images, same keywords)
  app.post("/api/moodboards/:id/shuffle", async (req, res) => {
    try {
      const { id } = req.params;
      const existingMoodboard = await storage.getMoodboard(id);
      
      if (!existingMoodboard) {
        return res.status(404).json({ message: "Moodboard not found" });
      }

      // Generate new color palette and images with same keywords
      const colorPalette = generateColorPalette(existingMoodboard.keywords);
      const images = await fetchImagesFromUnsplash(existingMoodboard.keywords, 4);
      
      const updatedMoodboard = await storage.updateMoodboard(id, {
        colorPalette,
        images
      });
      
      res.json({ moodboard: updatedMoodboard });
    } catch (error) {
      console.error('Error shuffling moodboard:', error);
      res.status(500).json({ message: "Failed to shuffle moodboard" });
    }
  });

  // Generate random vibe and create moodboard
  app.post("/api/moodboards/random", async (req, res) => {
    try {
      // Generate random vibe using OpenAI
      const vibeInput = await generateRandomVibe();
      
      // Generate keywords using OpenAI
      const keywords = await generateKeywordsFromVibe(vibeInput);
      
      // Generate color palette
      const colorPalette = generateColorPalette(keywords);
      
      // Fetch images from Unsplash
      const images = await fetchImagesFromUnsplash(keywords, 4);
      
      // Generate typography suggestions
      const typography = generateTypographySuggestions(keywords);
      
      const moodboardData = {
        vibeInput,
        keywords,
        colorPalette,
        images,
        typography
      };

      const validatedData = insertMoodboardSchema.parse(moodboardData);
      const moodboard = await storage.createMoodboard(validatedData);
      
      res.json({ moodboard });
    } catch (error) {
      console.error('Error generating random moodboard:', error);
      res.status(500).json({ message: "Failed to generate random moodboard" });
    }
  });

  // Get moodboard by ID (for share links)
  app.get("/api/moodboards/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const moodboard = await storage.getMoodboard(id);
      
      if (!moodboard) {
        return res.status(404).json({ message: "Moodboard not found" });
      }
      
      res.json({ moodboard });
    } catch (error) {
      console.error('Error fetching moodboard:', error);
      res.status(500).json({ message: "Failed to fetch moodboard" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateTypographySuggestions(keywords: string[]) {
  const typographyMap: Record<string, any> = {
    'elegant': {
      primary: { name: 'Playfair Display', category: 'Elegant Serif', description: 'Perfect for sophisticated headings and luxury brands' },
      secondary: { name: 'Source Sans Pro', category: 'Clean Sans', description: 'Readable and professional for body text' }
    },
    'modern': {
      primary: { name: 'Montserrat', category: 'Modern Sans', description: 'Clean and versatile for contemporary designs' },
      secondary: { name: 'Open Sans', category: 'Friendly Sans', description: 'Highly readable for all text content' }
    },
    'ethereal': {
      primary: { name: 'Cormorant Garamond', category: 'Elegant Serif', description: 'Ethereal and flowing for dreamy aesthetics' },
      secondary: { name: 'Lato', category: 'Warm Sans', description: 'Soft and approachable for supporting text' }
    },
    'futuristic': {
      primary: { name: 'Orbitron', category: 'Sci-Fi Sans', description: 'Geometric and technological for future themes' },
      secondary: { name: 'Roboto', category: 'Tech Sans', description: 'Clean and systematic for digital interfaces' }
    },
    'vintage': {
      primary: { name: 'Libre Baskerville', category: 'Classic Serif', description: 'Timeless and traditional for vintage appeal' },
      secondary: { name: 'Lora', category: 'Readable Serif', description: 'Warm and friendly for extended reading' }
    },
    'mystical': {
      primary: { name: 'Cinzel', category: 'Ancient Serif', description: 'Inspired by ancient inscriptions and mystical themes' },
      secondary: { name: 'Source Serif Pro', category: 'Modern Serif', description: 'Contemporary serif for body text' }
    }
  };

  // Find the best match for keywords
  for (const keyword of keywords) {
    if (typographyMap[keyword.toLowerCase()]) {
      return typographyMap[keyword.toLowerCase()];
    }
  }

  // Default typography
  return {
    primary: { name: 'Montserrat', category: 'Modern Sans', description: 'Clean and versatile for contemporary designs' },
    secondary: { name: 'Open Sans', category: 'Friendly Sans', description: 'Highly readable for all text content' }
  };
}
