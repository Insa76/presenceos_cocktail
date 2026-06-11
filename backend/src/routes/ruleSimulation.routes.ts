import { Router } from "express";
import { simulateRule } from "../controllers/ruleSimulation.controller.js";

const router = Router();

/**
 * 🧪 Simulador de reglas (no ejecuta)
 */
router.post(
  "/manager/:venueId/rules/simulate",
  simulateRule
);

export default router;
