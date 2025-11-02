import { Router } from "express";
import { storage } from "./storage";
import { insertLiveStreamSchema } from "@shared/schema";
import { createCloudinaryStream, deleteCloudinaryStream, getCloudinaryStreamStatus } from "./cloudinary";

const router = Router();

router.get("/api/streams", async (req, res) => {
  try {
    const streams = await storage.getLiveStreams();
    res.json(streams);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch streams" });
  }
});

router.get("/api/streams/:id", async (req, res) => {
  try {
    const stream = await storage.getLiveStream(req.params.id);
    if (!stream) {
      return res.status(404).json({ error: "Stream not found" });
    }
    res.json(stream);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch stream" });
  }
});

router.post("/api/streams", async (req, res) => {
  try {
    const validated = insertLiveStreamSchema.parse(req.body);
    
    const cloudinaryStream = await createCloudinaryStream(validated.name);
    
    const hlsOutput = cloudinaryStream.outputs.find(o => o.type === 'hls');
    
    const stream = await storage.createLiveStream({
      name: validated.name,
      cloudinaryStreamId: cloudinaryStream.id,
      rtmpUrl: cloudinaryStream.input.uri,
      streamKey: cloudinaryStream.input.stream_key,
      hlsUrl: hlsOutput?.uri || '',
      status: 'inactive',
    });
    
    res.json(stream);
  } catch (error) {
    console.error("Error creating stream:", error);
    res.status(400).json({ error: error instanceof Error ? error.message : "Failed to create stream" });
  }
});

router.get("/api/streams/:id/status", async (req, res) => {
  try {
    const stream = await storage.getLiveStream(req.params.id);
    if (!stream || !stream.cloudinaryStreamId) {
      return res.status(404).json({ error: "Stream not found" });
    }

    const cloudinaryStatus = await getCloudinaryStreamStatus(stream.cloudinaryStreamId);
    
    const isActive = cloudinaryStatus.state === 'active';
    
    if (stream.status !== (isActive ? 'active' : 'inactive')) {
      await storage.updateLiveStream(stream.id, {
        status: isActive ? 'active' : 'inactive',
      });
    }
    
    res.json({
      status: isActive ? 'active' : 'inactive',
      cloudinaryData: cloudinaryStatus,
    });
  } catch (error) {
    console.error("Error getting stream status:", error);
    res.status(500).json({ error: "Failed to get stream status" });
  }
});

router.delete("/api/streams/:id", async (req, res) => {
  try {
    const stream = await storage.getLiveStream(req.params.id);
    if (!stream) {
      return res.status(404).json({ error: "Stream not found" });
    }

    if (stream.cloudinaryStreamId) {
      await deleteCloudinaryStream(stream.cloudinaryStreamId);
    }

    await storage.deleteLiveStream(req.params.id);
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting stream:", error);
    res.status(500).json({ error: "Failed to delete stream" });
  }
});

export default router;
