import { prisma } from "../config/prisma.js";
import {
  TableStatus,
  TableActorType,
} from "@prisma/client";

/* =========================
   Tipos
========================= */

type ChangeTableStatusInput = {
  zoneId: string;
  to: TableStatus;
  actorType: TableActorType;
  actorId?: string | null;
  reason?: string;
};

/* =========================
   Transiciones válidas
========================= */

const VALID_TRANSITIONS: Record<
  TableStatus,
  TableStatus[]
> = {
  FREE: ["OCCUPIED"],

  OCCUPIED: [
    "REQUESTED_BILL",
    "FREE", // abandono
  ],

  REQUESTED_BILL: [
    "PAYMENT_PENDING",
    "PAID_UNCONFIRMED",
  ],

  PAYMENT_PENDING: [
    "PAID_UNCONFIRMED",
  ],

  PAID_UNCONFIRMED: [
    "READY_TO_CLEAR",
  ],

  READY_TO_CLEAR: [
    "FREE",
  ],
};

/* =========================
   Reglas por actor
========================= */

function canActorPerformTransition(
  actor: TableActorType,
  from: TableStatus,
  to: TableStatus
): boolean {
  // SYSTEM nunca confirma ni libera
  if (actor === "SYSTEM") {
    if (
      to === "FREE" ||
      to === "READY_TO_CLEAR"
    ) {
      return false;
    }
  }

  return true;
}

/* =========================
   Servicio principal
========================= */

export async function changeTableStatus(
  input: ChangeTableStatusInput
) {
  const { zoneId, to, actorType, actorId, reason } =
    input;

  // 1️⃣ Obtener zona actual
  const zone = await prisma.zone.findUnique({
    where: { id: zoneId },
    select: {
      id: true,
      status: true,
    },
  });

  if (!zone) {
    throw new Error("ZONE_NOT_FOUND");
  }

  const from = zone.status;

  // 2️⃣ No-op (mismo estado)
  if (from === to) {
    return {
      ok: true,
      skipped: true,
      reason: "STATUS_ALREADY_SET",
    };
  }

  // 3️⃣ Validar transición
  const allowed =
    VALID_TRANSITIONS[from] ?? [];

  if (!allowed.includes(to)) {
    throw new Error(
      `INVALID_TRANSITION ${from} → ${to}`
    );
  }

  // 4️⃣ Validar actor
  if (
    !canActorPerformTransition(
      actorType,
      from,
      to
    )
  ) {
    throw new Error(
      `ACTOR_NOT_ALLOWED ${actorType} → ${to}`
    );
  }

  // 5️⃣ Transacción atómica
  const result = await prisma.$transaction(
    async (tx) => {
      // Update Zone
      const updatedZone = await tx.zone.update({
        where: { id: zoneId },
        data: {
          status: to,
          statusAt: new Date(),
          updatedAt: new Date(),
        },
      });

      // Log
      await tx.tableStatusLog.create({
        data: {
          zoneId,
          from,
          to,
          actorType,
          actorId,
          reason,
        },
      });

      return updatedZone;
    }
  );

  return {
    ok: true,
    zoneId,
    from,
    to,
    actorType,
    changedAt: new Date(),
  };
}
