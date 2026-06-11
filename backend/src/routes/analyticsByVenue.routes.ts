import { Router } from "express";
import { getAnalyticsByVenueController } from "../controllers/analyticsByVenue.controller.js";

const router = Router();

router.get(
  "/analytics/venues",
  getAnalyticsByVenueController
);

export default router;
