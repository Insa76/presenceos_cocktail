import { Router } from "express";
import {
  getRules,
  updateAutoFeatureRule,
} from "../controllers/rules.controller.js";

const router = Router();

/**
 * ⚙️ Panel de reglas (encargado)
 */
router.get(
  "/manager/:venueId/rules",
  getRules
);

router.post(
  "/manager/:venueId/rules/auto-feature",
  updateAutoFeatureRule
);

export default router;
