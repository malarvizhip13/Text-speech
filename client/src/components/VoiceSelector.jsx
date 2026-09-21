export default function VoiceSelector({ voices, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="voice">Voice</label>
      <select id="voice" value={value} onChange={(e) => onChange(e.target.value)}>
        {voices.map((v) => (
          <option key={v.name} value={v.name}>
            {v.name} ({v.gender})
          </option>
        ))}
      </select>
    </div>
  );
}
