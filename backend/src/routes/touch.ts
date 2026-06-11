import { Router } from "express";
import { handleTouch } from "../controllers/touch.controller.js";

export const touchRouter = Router();

touchRouter.get("/:code", handleTouch);
