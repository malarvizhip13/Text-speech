export default function DownloadButton({ audioUrl }) {
  if (!audioUrl) return null;

  return (
    <a className="btn-secondary" href={audioUrl} download>
      Download audio
    </a>
  );
}
