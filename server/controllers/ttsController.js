import { generateSpeech } from "../services/ttsService.js";
import { SUPPORTED_VOICES } from "../utils/languages.js";

export async function handleGenerateSpeech(req, res, next) {
  try {
    const { text, language, voice } = req.body;
    const { filename } = await generateSpeech({ text, language, voice });

    res.status(201).json({
      success: true,
      audioUrl: `/audio/${filename}`,
    });
  } catch (err) {
    next(err);
  }
}

export function handleGetVoices(req, res) {
  res.status(200).json({ voices: SUPPORTED_VOICES });
}

export function handleHealthCheck(req, res) {
  res.status(200).json({ success: true, status: "ok" });
}
