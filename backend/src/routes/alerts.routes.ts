import { Router } from "express";
import { runAlerts } from "../services/alertsRunner.js";
import { parseWindowToDate } from "../utils/timeWindow.js";
import { prisma } from "../config/prisma.js";
import { getActiveMutedAlerts, disableAlertMute, enableAlertMute  } from "../controllers/alertsMuted.controller.js";

const router = Router();

router.get("/analytics/alerts", async (req, res) => {
  const window = (req.query.window as string) || "15m";
  const from = parseWindowToDate(window);

  await runAlerts(from);

  const alerts = await prisma.alert.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  res.json({
    generatedAt: new Date().toISOString(),
    alerts,
  });
});

router.get(
  "/alerts/muted/active",
  getActiveMutedAlerts
);

router.post(
  "/alerts/muted/:id/disable",
  disableAlertMute
);

router.post(
  "/alerts/muted/:id/enable",
  enableAlertMute
);

export default router;
