export default function AudioPlayer({ audioUrl }) {
  if (!audioUrl) return null;

  return (
    <div className="panel">
      <label>Generated audio</label>
      <audio controls src={audioUrl} style={{ width: "100%" }} />
    </div>
  );
}
