import { Router } from "express";
import { createInteraction } from "../controllers/interaction.controller.js";

const router = Router();

router.post("/interaction", createInteraction);

export default router;
