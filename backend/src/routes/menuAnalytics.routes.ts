import { Router } from "express";
import { menuAnalyticsController } from "../controllers/menuAnalytics.controller.js";

const router = Router();

/**
 * 📊 Analytics de carta (items más vistos)
 */
router.get(
  "/analytics/menu/:venueId",
  menuAnalyticsController
);

export default router;
