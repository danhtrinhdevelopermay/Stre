import { pgTable, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const liveStreams = pgTable("live_streams", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  cloudinaryStreamId: text("cloudinary_stream_id"),
  rtmpUrl: text("rtmp_url"),
  streamKey: text("stream_key"),
  hlsUrl: text("hls_url"),
  status: text("status").notNull().default("inactive"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertLiveStreamSchema = createInsertSchema(liveStreams).omit({
  id: true,
  createdAt: true,
});

export type InsertLiveStream = z.infer<typeof insertLiveStreamSchema>;
export type LiveStream = typeof liveStreams.$inferSelect;
