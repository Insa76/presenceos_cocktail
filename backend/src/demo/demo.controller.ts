// src/demo/demo.controller.ts

import { Request, Response } from "express";
import {
  startDemo,
  getDemoContext,
  executeDemoInteraction,
  getDemoStatus,
  resetDemo,
} from "./demo.service.js";
import { InteractionType } from "@prisma/client";

export async function startDemoHandler(
  _req: Request,
  res: Response
) {
  try {
    const data = await startDemo();
    res.json({ ok: true, ...data });
  } catch (err) {
    res.status(500).json({ error: "DEMO_START_FAILED" });
  }
}

export async function demoContextHandler(
  _req: Request,
  res: Response
) {
  try {
    const actions = await getDemoContext();
    res.json({ ok: true, actions });
  } catch (err) {
    res.status(400).json({ error: "DEMO_CONTEXT_FAILED" });
  }
}

export async function demoInteractionHandler(
  req: Request,
  res: Response
) {
  try {
    const { action } = req.body;

    const interaction = await executeDemoInteraction(
      action as InteractionType
    );

    res.json({ ok: true, interaction });
  } catch (err) {
    res.status(400).json({ error: "DEMO_INTERACTION_FAILED" });
  }
}

export function demoStatusHandler(
  _req: Request,
  res: Response
) {
  res.json(getDemoStatus());
}

export function demoResetHandler(
  _req: Request,
  res: Response
) {
  resetDemo();
  res.json({ ok: true });
}
