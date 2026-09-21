// Central error handler. Any error passed via next(err) lands here.
export function errorHandler(err, req, res, next) {
  console.error("[error]", err.message);

  if (err.code === "AUTH_FAILED") {
    return res.status(401).json({ success: false, error: "TTS provider authentication failed." });
  }
  if (err.code === "PROVIDER_UNAVAILABLE") {
    return res.status(503).json({ success: false, error: "TTS provider is temporarily unavailable." });
  }
  if (err.code === "NETWORK_ERROR") {
    return res.status(503).json({ success: false, error: "Network error while contacting TTS provider." });
  }

  res.status(500).json({ success: false, error: "Internal server error." });
}

export function notFoundHandler(req, res) {
  res.status(404).json({ success: false, error: "Resource not found." });
}
