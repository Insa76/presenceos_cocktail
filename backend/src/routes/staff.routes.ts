import { Router } from "express";
import {
  performZoneAction,
  getStaffZones,
} from "../controllers/staff.controller.js";

const router = Router();

/**
 * Listado de mesas para StaffBoard
 */
router.get("/zones", getStaffZones);

/**
 * Ejecutar acción sobre una mesa
 */
router.post(
  "/zones/:zoneId/action",
  performZoneAction
);

export default router;
