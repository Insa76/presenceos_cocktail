import { Router } from "express";
import { toggleItemFeatured } from "../controllers/menuAdmin.controller.js";

const router = Router();

/**
 * ⭐ Destacar / quitar destacado de ítem
 * (solo encargado / admin)
 */
router.post(
  "/admin/menu/item/:itemId/featured",
  toggleItemFeatured
);

export default router;
