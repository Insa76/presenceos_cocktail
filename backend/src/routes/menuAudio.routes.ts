import { Router } from "express";
import { getMenuAudio } from "../controllers/menuAudio.controller.js";

const router = Router();

router.get(
  "/menu/:venueId/audio",
  getMenuAudio
);

export default router;
