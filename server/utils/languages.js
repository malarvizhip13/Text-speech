// Static reference list used for validation and for the GET /api/voices response.
// In a real integration, replace this with a live call to your TTS provider's
// "list voices" endpoint (most providers offer one) and cache the result.

export const SUPPORTED_VOICES = [
  { name: "English Voice 1", language: "en-US", gender: "Female" },
  { name: "English Voice 2", language: "en-US", gender: "Male" },
  { name: "English Voice (UK)", language: "en-GB", gender: "Female" },
  { name: "Hindi Voice 1", language: "hi-IN", gender: "Female" },
  { name: "Hindi Voice 2", language: "hi-IN", gender: "Male" },
  { name: "Gujarati Voice 1", language: "gu-IN", gender: "Female" },
  { name: "Marathi Voice 1", language: "mr-IN", gender: "Female" },
  { name: "Spanish Voice 1", language: "es-ES", gender: "Female" },
  { name: "French Voice 1", language: "fr-FR", gender: "Male" },
  { name: "German Voice 1", language: "de-DE", gender: "Female" },
];

export function isSupportedLanguage(language) {
  return SUPPORTED_VOICES.some((v) => v.language === language);
}

export function isVoiceValidForLanguage(voiceName, language) {
  return SUPPORTED_VOICES.some(
    (v) => v.name === voiceName && v.language === language
  );
}
