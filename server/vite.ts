import { type Express } from "express";
import type * as http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const log = console.log;

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "../dist");
  
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory. Please run 'npm run build' first.`
    );
  }

  const express = require("express");
  app.use(express.static(distPath));

  app.use("*", (req: any, res: any) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}

export async function setupVite(app: Express, fn?: (app: Express) => void): Promise<http.Server> {
  if (process.env.NODE_ENV === "production") {
    if (fn) {
      fn(app);
    }
    return (await import("http")).createServer(app);
  } else {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.use(vite.middlewares);
    return (await import("http")).createServer(app);
  }
}
