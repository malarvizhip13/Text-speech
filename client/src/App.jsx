import { useEffect, useState } from "react";
import TextInput from "./components/TextInput.jsx";
import LanguageSelector from "./components/LanguageSelector.jsx";
import VoiceSelector from "./components/VoiceSelector.jsx";
import GenerateButton from "./components/GenerateButton.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";

export default function App() {
  const [text, setText] = useState(
    "Hello! Welcome to the Text-to-Speech app."
  );

  const [allVoices, setAllVoices] = useState([]);
  const [language, setLanguage] = useState("");
  const [voice, setVoice] = useState("");

  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState(null);

  // Load voices from browser
  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setError("Your browser does not support Text-to-Speech.");
      return;
    }

    const loadVoices = () => {
      const browserVoices = window.speechSynthesis.getVoices();

      const voices = browserVoices.map((v) => ({
        name: v.name,
        language: v.lang,
        originalVoice: v,
      }));

      setAllVoices(voices);

      if (voices.length > 0) {
        setLanguage((current) => current || voices[0].language);
        setVoice((current) => current || voices[0].name);
      }
    };

    loadVoices();

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoices
    );

    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoices
      );
    };
  }, []);

  // Get languages
  const languages = [
    ...new Set(allVoices.map((v) => v.language)),
  ];

  // Get voices for selected language
  const voicesForLanguage = allVoices.filter(
    (v) => v.language === language
  );

  // Select first voice when language changes
  useEffect(() => {
    if (voicesForLanguage.length > 0) {
      setVoice(voicesForLanguage[0].name);
    }
  }, [language, allVoices]);

  async function handleGenerate() {
    setError(null);

    if (!text.trim()) {
      setError("Enter some text before generating speech.");
      return;
    }

    if (!("speechSynthesis" in window)) {
      setError("Your browser does not support Text-to-Speech.");
      return;
    }

    // Stop existing speech
    window.speechSynthesis.cancel();

    const selectedVoice = allVoices.find(
      (v) =>
        v.name === voice &&
        v.language === language
    );

    const utterance = new SpeechSynthesisUtterance(text);

    if (selectedVoice?.originalVoice) {
      utterance.voice = selectedVoice.originalVoice;
    }

    utterance.lang = language || "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setSpeaking(true);
    };

    utterance.onend = () => {
      setSpeaking(false);
    };

    utterance.onerror = () => {
      setSpeaking(false);
      setError("Unable to play the speech.");
    };

    setSpeaking(true);

    window.speechSynthesis.speak(utterance);
  }

  function handleStop() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function handleClear() {
    window.speechSynthesis.cancel();

    setText("");
    setSpeaking(false);
    setError(null);
  }

  return (
    <div className="app">
      <h1>Text to Speech</h1>

      <TextInput
        value={text}
        onChange={setText}
      />

      <div className="row">
        <LanguageSelector
          languages={languages}
          value={language}
          onChange={setLanguage}
        />

        <VoiceSelector
          voices={voicesForLanguage}
          value={voice}
          onChange={setVoice}
        />
      </div>

      <ErrorMessage message={error} />

      <div className="actions">
        <GenerateButton
          onClick={handleGenerate}
          loading={speaking}
          disabled={!text.trim()}
        />

        <button
          className="btn-secondary"
          onClick={handleStop}
          disabled={!speaking}
        >
          Stop
        </button>

        <button
          className="btn-secondary"
          onClick={handleClear}
        >
          Clear
        </button>
      </div>

      {speaking && (
        <div className="panel">
          🔊 Speaking...
        </div>
      )}
    </div>
  );
}