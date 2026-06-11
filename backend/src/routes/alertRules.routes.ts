import { Router } from "express";
import {
  getAlertRules,
  updateAlertRule,
} from "../controllers/alertRules.controller.js";

const router = Router();

router.get(
  "/venues/:venueId/alert-rules",
  getAlertRules
);

router.put(
  "/alert-rules/:id",
  updateAlertRule
);

router.get("/alert-rules", getAlertRules);

export default router;
