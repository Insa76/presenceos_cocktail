import { Router } from "express";
import { promoAnalyticsController } from "../controllers/promoAnalytics.controller.js";

const router = Router();

router.get(
  "/analytics/promos/:venueId",
  promoAnalyticsController
);

export default router;
