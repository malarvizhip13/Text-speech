import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

import ttsRoutes from "./routes/ttsRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

// --- Security & core middleware ---
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json());

// Rate limit the TTS endpoint to prevent abuse of the provider's API.
const ttsLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: { success: false, error: "Too many requests. Please slow down." },
  statusCode: 429,
});
app.use("/api/tts", ttsLimiter);

// --- Routes ---
app.use("/api", ttsRoutes);

// Serve generated audio files
app.use("/audio", express.static(path.join(__dirname, "tmp-audio")));

// --- Error handling (must be last) ---
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`TTS server running on http://localhost:${PORT}`);
});
