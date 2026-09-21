# Text-to-Speech Application

A full-stack Text-to-Speech (TTS) web app: React frontend + Node.js/Express backend, integrating a cloud TTS provider.

## Project structure

```
text-to-speech/
├── client/            React frontend (Vite)
│   └── src/
│       ├── components/
│       ├── services/
│       └── App.jsx
├── server/            Express backend
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   └── utils/
├── .env.example
└── README.md
```

## Features

- Text input with live character/word count and a 500-character limit
- Language and voice selection (voices are validated server-side against language)
- `POST /api/tts` generates speech; `GET /api/voices` lists available voices
- Audio playback in-browser and downloadable audio file
- Input validation, rate limiting, and centralized error handling (400/401/404/429/500/503)
- API credentials kept server-side only, via environment variables

## Getting started

### 1. Backend

```bash
cd server
npm install
cp ../.env.example ../.env   # then fill in a real TTS provider key
npm run dev
```

The server runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

The app runs on `http://localhost:5173` and proxies `/api` and `/audio` requests to the backend (see `client/vite.config.js`).

## Connecting a real TTS provider

`server/services/ttsService.js` ships wired up for **Google Cloud Text-to-Speech** via its REST API and `GOOGLE_TTS_API_KEY`. To use a different provider:

1. Replace the request logic inside `generateSpeech()` with that provider's SDK/API call (Azure Speech, Amazon Polly, or ElevenLabs).
2. Update `server/utils/languages.js` with the voice names/languages that provider actually offers.
3. Add the provider's credentials to `.env` (see `.env.example` for the expected variable names).

Without a real API key, `POST /api/tts` will correctly return a `401` with `"TTS provider authentication failed."` — this is expected and demonstrates the error-handling path.

## Try it instantly (no setup)

A self-contained browser demo using the Web Speech API (no server or API key required) is included separately so you can see the UX end-to-end before wiring up the backend.

## API reference

### `POST /api/tts`
```json
// Request
{ "text": "Hello", "language": "en-US", "voice": "English Voice 1" }

// Response (201)
{ "success": true, "audioUrl": "/audio/speech-1234.mp3" }
```

### `GET /api/voices`
```json
{ "voices": [{ "name": "English Voice 1", "language": "en-US", "gender": "Female" }] }
```

### `GET /api/health`
```json
{ "success": true, "status": "ok" }
```

## HTTP status codes used

| Status | Meaning |
|--------|---------|
| 200 | Successful request |
| 201 | Resource created (audio generated) |
| 400 | Invalid request (empty text, bad language/voice) |
| 401 | Unauthorized (bad TTS provider credentials) |
| 404 | Resource not found |
| 429 | Too many requests (rate limited) |
| 500 | Internal server error |
| 503 | External TTS provider unavailable / network failure |

## Security notes

- API keys live only in `server/.env`, never in the React app
- `.env` is git-ignored
- `/api/tts` is rate-limited (20 requests/minute per client by default)
- Text length is capped and validated server-side
- CORS is restricted to `CLIENT_ORIGIN`

## Testing checklist

- Empty text, text over the limit, invalid language, invalid voice → all return `400`
- Missing/invalid provider key → `401`
- Provider outage / network failure → `503`
- `GET /api/health` → `200`
- Use Postman to exercise `POST /api/tts` and `GET /api/voices` directly

## Next steps (Level 2 / 3)

See the project brief for optional advanced features: authentication, speech history, favorites, audio customization (speed/pitch), file upload (TXT/PDF/DOCX), and AI text enhancement before synthesis.
