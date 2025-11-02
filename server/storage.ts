import type { LiveStream, InsertLiveStream } from "@shared/schema";

export interface IStorage {
  getLiveStreams(): Promise<LiveStream[]>;
  getLiveStream(id: string): Promise<LiveStream | null>;
  createLiveStream(stream: InsertLiveStream): Promise<LiveStream>;
  updateLiveStream(id: string, stream: Partial<InsertLiveStream>): Promise<LiveStream | null>;
  deleteLiveStream(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private streams: Map<string, LiveStream> = new Map();
  private idCounter = 0;

  async getLiveStreams(): Promise<LiveStream[]> {
    return Array.from(this.streams.values());
  }

  async getLiveStream(id: string): Promise<LiveStream | null> {
    return this.streams.get(id) || null;
  }

  async createLiveStream(stream: InsertLiveStream): Promise<LiveStream> {
    const id = `stream_${++this.idCounter}`;
    const newStream: LiveStream = {
      ...stream,
      id,
      createdAt: new Date(),
    };
    this.streams.set(id, newStream);
    return newStream;
  }

  async updateLiveStream(id: string, streamUpdate: Partial<InsertLiveStream>): Promise<LiveStream | null> {
    const stream = this.streams.get(id);
    if (!stream) return null;

    const updated = { ...stream, ...streamUpdate };
    this.streams.set(id, updated);
    return updated;
  }

  async deleteLiveStream(id: string): Promise<boolean> {
    return this.streams.delete(id);
  }
}

export const storage = new MemStorage();
