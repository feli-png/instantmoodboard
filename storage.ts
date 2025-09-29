import { type Moodboard, type InsertMoodboard } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getMoodboard(id: string): Promise<Moodboard | undefined>;
  createMoodboard(moodboard: InsertMoodboard): Promise<Moodboard>;
  updateMoodboard(id: string, updates: Partial<Moodboard>): Promise<Moodboard | undefined>;
}

export class MemStorage implements IStorage {
  private moodboards: Map<string, Moodboard>;

  constructor() {
    this.moodboards = new Map();
  }

  async getMoodboard(id: string): Promise<Moodboard | undefined> {
    return this.moodboards.get(id);
  }

  async createMoodboard(insertMoodboard: InsertMoodboard): Promise<Moodboard> {
    const id = randomUUID();
    const shareUrl = `${process.env.REPLIT_DOMAINS?.split(',')[0] || 'localhost:5000'}/?moodboard=${id}`;
    const moodboard: Moodboard = { 
      ...insertMoodboard, 
      id,
      shareUrl: shareUrl as string
    } as Moodboard;
    this.moodboards.set(id, moodboard);
    return moodboard;
  }

  async updateMoodboard(id: string, updates: Partial<Moodboard>): Promise<Moodboard | undefined> {
    const existing = this.moodboards.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.moodboards.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
