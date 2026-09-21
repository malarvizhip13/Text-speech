const MAX_CHARS = 500;

export default function TextInput({ value, onChange }) {
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="field">
      <label htmlFor="text">Your text</label>
      <textarea
        id="text"
        maxLength={MAX_CHARS}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type or paste text to convert to speech..."
      />
      <div className="meta">
        <span>{words} word{words === 1 ? "" : "s"}</span>
        <span className={value.length >= MAX_CHARS ? "over" : ""}>
          {value.length}/{MAX_CHARS}
        </span>
      </div>
    </div>
  );
}
