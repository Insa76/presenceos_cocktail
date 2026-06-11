import { prisma } from "../config/prisma.js";
import { changeTableStatus } from "../services/tableStatus.service.js";
import { TableStatus } from "@prisma/client";

/* =========================
   Configuración
========================= */

const BILL_PENDING_MINUTES = 5;
const PAYMENT_UNCONFIRMED_MINUTES = 10;
const READY_TO_CLEAR_MINUTES = 15;

/* =========================
   Job principal
========================= */

export async function runTableHeuristics() {
  const now = new Date();

  /* =========================
     1️⃣ REQUESTED_BILL → PAYMENT_PENDING
  ========================= */

  const billPendingSince = new Date(
    now.getTime() - BILL_PENDING_MINUTES * 60 * 1000
  );

  const requestedBillZones =
    await prisma.zone.findMany({
      where: {
        status: "REQUESTED_BILL",
        statusAt: { lte: billPendingSince },
      },
      select: { id: true },
    });

  for (const zone of requestedBillZones) {
    await safeChange({
      zoneId: zone.id,
      to: "PAYMENT_PENDING",
      reason: "Tiempo transcurrido tras pedir la cuenta",
    });
  }

  /* =========================
     2️⃣ PAYMENT_PENDING → PAID_UNCONFIRMED
  ========================= */

  const paymentUnconfirmedSince = new Date(
    now.getTime() -
      PAYMENT_UNCONFIRMED_MINUTES * 60 * 1000
  );

  const pendingPaymentZones =
    await prisma.zone.findMany({
      where: {
        status: "PAYMENT_PENDING",
        statusAt: { lte: paymentUnconfirmedSince },
      },
      select: { id: true },
    });

  for (const zone of pendingPaymentZones) {
    await safeChange({
      zoneId: zone.id,
      to: "PAID_UNCONFIRMED",
      reason: "Probable pago sin confirmación",
    });
  }

  /* =========================
     3️⃣ PAID_UNCONFIRMED → READY_TO_CLEAR
  ========================= */

  const readyToClearSince = new Date(
    now.getTime() -
      READY_TO_CLEAR_MINUTES * 60 * 1000
  );

  const paidZones =
    await prisma.zone.findMany({
      where: {
        status: "PAID_UNCONFIRMED",
        statusAt: { lte: readyToClearSince },
      },
      select: { id: true },
    });

  for (const zone of paidZones) {
    await safeChange({
      zoneId: zone.id,
      to: "READY_TO_CLEAR",
      reason: "Mesa probablemente libre para limpiar",
    });
  }
}

/* =========================
   Helper seguro
========================= */

async function safeChange({
  zoneId,
  to,
  reason,
}: {
  zoneId: string;
  to: TableStatus;
  reason: string;
}) {
  try {
    await changeTableStatus({
      zoneId,
      to,
      actorType: "SYSTEM",
      reason,
    });
  } catch (err) {
    // ⚠️ Importante: no frenar el job por una mesa
    console.warn(
      `⚠️ TableHeuristics skip ${zoneId}:`,
      (err as Error).message
    );
  }
}
