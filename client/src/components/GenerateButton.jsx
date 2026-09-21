export default function GenerateButton({ onClick, loading, disabled }) {
  return (
    <button className="btn-primary" onClick={onClick} disabled={disabled || loading}>
      {loading ? "Generating..." : "Generate speech"}
    </button>
  );
}
