import { Router } from "express";
import { getMenuByVenue } from "../controllers/menu.controller.js";

const router = Router();

/**
 * 📱 Carta pública para cliente
 */
router.get(
  "/menu/:venueId",
  getMenuByVenue
);

export default router;
