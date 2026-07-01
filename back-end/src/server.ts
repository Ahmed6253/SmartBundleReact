import express from "express";
import cors from "cors";
import parts from "./data/parts.json" with { type: "json" };
import type { Part } from "./types/part";

const app = express();

const PORT = 5000;
const CORS_PORT = 5173;

const catalog: Part[] = parts;

app.use(cors({ origin: `http://localhost:${CORS_PORT}` }));

app.get("/parts", (_req, res) => {
  res.json(catalog);
});

app.get("/parts/:id", (req, res) => {
  const part = catalog.find((p) => p.id === req.params.id);
  if (!part) {
    res.status(404).json({ error: "Part not found" });
    return;
  }
  res.json(part);
});

app.listen(PORT, () => {
  console.log(`Mock backend running on http://localhost:${PORT}`);
});
