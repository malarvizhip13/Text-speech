import { isSupportedLanguage, isVoiceValidForLanguage } from "../utils/languages.js";

const MAX_TEXT_LENGTH = parseInt(process.env.MAX_TEXT_LENGTH || "500", 10);

export function validateTtsRequest(req, res, next) {
  if (!req.is("application/json")) {
    return res.status(400).json({
      success: false,
      error: "Content-Type must be application/json",
    });
  }

  const { text, language, voice } = req.body || {};

  if (!text || typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ success: false, error: "Text must not be empty." });
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({
      success: false,
      error: `Text exceeds the maximum allowed length of ${MAX_TEXT_LENGTH} characters.`,
    });
  }

  if (!language || !isSupportedLanguage(language)) {
    return res.status(400).json({ success: false, error: "Unsupported or missing language." });
  }

  if (!voice || !isVoiceValidForLanguage(voice, language)) {
    return res.status(400).json({
      success: false,
      error: "Voice is invalid, or does not belong to the selected language.",
    });
  }

  next();
}
