import { Router } from "express";
import {
  getNotifications,
  markAsRead,
} from "../controllers/notifications.controller.js";

const router = Router();

router.get(
  "/manager/:venueId/notifications",
  getNotifications
);

router.post(
  "/manager/notifications/:id/read",
  markAsRead
);

export default router;
