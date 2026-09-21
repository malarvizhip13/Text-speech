import { Router } from "express";
import { validateTtsRequest } from "../middleware/validate.js";
import {
  handleGenerateSpeech,
  handleGetVoices,
  handleHealthCheck,
} from "../controllers/ttsController.js";

const router = Router();

router.post("/tts", validateTtsRequest, handleGenerateSpeech);
router.get("/voices", handleGetVoices);
router.get("/health", handleHealthCheck);

export default router;
