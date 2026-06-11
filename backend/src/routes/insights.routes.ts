import { Router } from "express";
import { getInsightsHandler } from "../controllers/insights.controller.js";

const router = Router();

router.get("/insights", getInsightsHandler);

export default router;
