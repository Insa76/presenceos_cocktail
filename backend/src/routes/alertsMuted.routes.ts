import { Router } from "express";
import { Role } from "@prisma/client";

import { requireRole } from "../middlewares/requireRole.js";
import {
  disableAlertMute,
  enableAlertMute,
  getActiveMuteCount,
  getMuteLogs,
} from "../controllers/alertsMuted.controller.js";

const router = Router();

router.post(
  "/alerts/muted/:id/disable",
  requireRole([Role.ADMIN, Role.MANAGER]),
  disableAlertMute
);

router.post(
  "/alerts/muted/:id/enable",
  requireRole([Role.ADMIN, Role.MANAGER]),
  enableAlertMute
);

router.get(
  "/alerts/muted/:id/logs",
  requireRole([Role.ADMIN, Role.MANAGER]),
  getMuteLogs
);

router.get(
  "/alerts/muted/active/count",
  getActiveMuteCount
);

export default router;
