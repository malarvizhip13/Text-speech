import axios from "axios";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.join(__dirname, "..", "tmp-audio");

if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

/**
 * Generates speech audio for the given text using Google Cloud Text-to-Speech.
 * Swap this function's body for Azure Speech, Amazon Polly, or ElevenLabs —
 * the controller only cares that it resolves to { filename, audioBuffer }.
 */
export async function generateSpeech({ text, language, voice }) {
  const apiKey = process.env.GOOGLE_TTS_API_KEY;

  if (!apiKey) {
    const err = new Error("Missing TTS provider credentials.");
    err.code = "AUTH_FAILED";
    throw err;
  }

  try {
    const response = await axios.post(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
      {
        input: { text },
        voice: { languageCode: language, name: voice },
        audioConfig: { audioEncoding: "MP3" },
      },
      { timeout: 10000 }
    );

    const audioBuffer = Buffer.from(response.data.audioContent, "base64");
    const filename = `speech-${Date.now()}.mp3`;
    fs.writeFileSync(path.join(AUDIO_DIR, filename), audioBuffer);

    return { filename };
  } catch (err) {
    if (err.response?.status === 401 || err.response?.status === 403) {
      const authErr = new Error("Authentication with TTS provider failed.");
      authErr.code = "AUTH_FAILED";
      throw authErr;
    }
    if (err.response?.status >= 500) {
      const provErr = new Error("TTS provider returned a server error.");
      provErr.code = "PROVIDER_UNAVAILABLE";
      throw provErr;
    }
    if (err.code === "ECONNABORTED" || err.code === "ENOTFOUND") {
      const netErr = new Error("Could not reach TTS provider.");
      netErr.code = "NETWORK_ERROR";
      throw netErr;
    }
    throw err;
  }
}

export function getAudioPath(filename) {
  // Prevent path traversal — only allow filenames this service generated.
  const safe = path.basename(filename);
  return path.join(AUDIO_DIR, safe);
}
