import { Router } from "express";
import { trackItemViewController } from "../controllers/itemTracking.controller.js";

const router = Router();

/**
 * 📊 Tracking de vistas de ítems de la carta
 */
router.post(
  "/track/item-view",
  trackItemViewController
);

export default router;
