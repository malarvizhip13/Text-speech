export default function LanguageSelector({ languages, value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="language">Language</label>
      <select id="language" value={value} onChange={(e) => onChange(e.target.value)}>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
    </div>
  );
}
