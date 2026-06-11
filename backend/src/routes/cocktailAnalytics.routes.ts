import { Router }
from "express";

import {
  cocktailAnalyticsController,
}
from "../controllers/cocktailAnalytics.controller.js";

const router = Router();

router.get(
  "/cocktail/analytics",
  cocktailAnalyticsController
);

export default router;