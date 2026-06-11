// src/routes/demo.routes.ts

import { Router } from "express";
import {
  startDemoHandler,
  demoContextHandler,
  demoInteractionHandler,
  demoStatusHandler,
  demoResetHandler,
} from "../demo/demo.controller.js";

const router = Router();

router.post("/demo/start", startDemoHandler);
router.get("/demo/context", demoContextHandler);
router.post("/demo/interaction", demoInteractionHandler);
router.get("/demo/status", demoStatusHandler);
router.post("/demo/reset", demoResetHandler);

export default router;
