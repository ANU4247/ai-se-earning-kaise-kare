import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API Route to get config
  app.get("/api/config", async (req, res) => {
    console.log("GET /api/config requested");
    try {
      const configPath = path.join(process.cwd(), "src", "config.json");
      console.log("Reading config from:", configPath);
      const configData = await fs.readFile(configPath, "utf-8");
      res.json(JSON.parse(configData));
    } catch (error) {
      console.error("Error reading config:", error);
      res.status(500).json({ error: "Failed to read config" });
    }
  });

  // API Route to update config
  app.post("/api/config", async (req, res) => {
    console.log("POST /api/config requested");
    try {
      const configPath = path.join(process.cwd(), "src", "config.json");
      await fs.writeFile(configPath, JSON.stringify(req.body, null, 2));
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating config:", error);
      res.status(500).json({ error: "Failed to update config" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
