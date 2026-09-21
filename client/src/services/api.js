import axios from "axios";

const client = axios.create({ baseURL: "/api" });

export async function fetchVoices() {
  const { data } = await client.get("/voices");
  return data.voices;
}

export async function generateSpeech({ text, language, voice }) {
  const { data } = await client.post("/tts", { text, language, voice });
  return data.audioUrl;
}
