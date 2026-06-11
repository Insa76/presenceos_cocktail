import { Router } from "express";
import { getContext } from "../controllers/context.controller.js";

const router = Router();

router.get("/context/:sessionId", getContext);

export default router;
