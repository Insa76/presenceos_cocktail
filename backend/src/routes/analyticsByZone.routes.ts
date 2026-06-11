import { Router } from "express";
import { getAnalyticsByZone } from "../services/analyticsByZone.service.js";
import { parseWindowToDate } from "../utils/timeWindow.js";

const router = Router();

router.get("/analytics/zones", async (req, res) => {
  const window = (req.query.window as string) || "15m";
  const from = parseWindowToDate(window);

  const data = await getAnalyticsByZone(from);

  res.json({
    generatedAt: new Date().toISOString(),
    data,
  });
});

export default router;
