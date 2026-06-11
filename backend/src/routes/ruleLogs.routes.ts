import { Router } from "express";
import { getRuleLogs } from "../controllers/ruleLogs.controller.js";

const router = Router();

router.get(
  "/manager/:venueId/rules/logs",
  getRuleLogs
);

export default router;
