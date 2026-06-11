// src/demo/demo.service.ts

import { prisma } from "../config/prisma.js";
import { demoState } from "./demo.state.js";
import { evaluateContext } from "../context/evaluator.js";
import { InteractionType } from "@prisma/client";
import crypto from "crypto";

export async function startDemo() {
  // Reset previo
  demoState.sessionId = null;
  demoState.step = 0;

  // Touchpoint demo (Mesa 1)
  const touchpoint = await prisma.touchpoint.findFirst({
    where: { code: "MESA1" },
    include: { zone: true },
  });

  if (!touchpoint) {
    throw new Error("DEMO_TOUCHPOINT_NOT_FOUND");
  }

  // Crear sesión demo
  const session = await prisma.session.create({
    data: {
      deviceId: `demo-${crypto.randomUUID()}`,
      anonymousId: crypto.randomUUID(),
      zoneId: touchpoint.zoneId,
      touchpointId: touchpoint.id,
      status: "ACTIVE",
      isReturning: false,
    },
  });

  demoState.sessionId = session.id;
  demoState.step = 1;

  return {
    sessionId: session.id,
    zone: touchpoint.zone.name,
  };
}

export async function getDemoContext() {
  if (!demoState.sessionId) {
    throw new Error("DEMO_NOT_STARTED");
  }

  const actions = await evaluateContext(demoState.sessionId);
  demoState.step = 2;

  return actions;
}

export async function executeDemoInteraction(
  action: InteractionType
) {
  if (!demoState.sessionId) {
    throw new Error("DEMO_NOT_STARTED");
  }

  const session = await prisma.session.findUnique({
    where: { id: demoState.sessionId },
  });

  if (!session) {
    throw new Error("INVALID_SESSION");
  }

  const interaction = await prisma.interaction.create({
    data: {
      sessionId: session.id,
      type: action,
      zoneId: session.zoneId,
      touchpointId: session.touchpointId,
    },
  });

  demoState.step = 3;

  return interaction;
}

export function getDemoStatus() {
  return {
    sessionId: demoState.sessionId,
    step: demoState.step,
  };
}

export function resetDemo() {
  demoState.sessionId = null;
  demoState.step = 0;
}
