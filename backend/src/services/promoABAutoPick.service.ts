import { prisma } from "../config/prisma.js";

const MIN_IMPRESSIONS = 50;
const MIN_CTR_DIFF = 0.05;

export async function autoPickPromoWinner(
  venueId: string
) {
  const experiments =
    await prisma.promoExperiment.findMany({
      where: {
        venueId,
        isActive: true,
      },
      include: {
        variants: true,
      },
    });

  for (const experiment of experiments) {
    const stats = await getVariantStats(
      experiment.id
    );

    if (stats.length < 2) continue;

    const [a, b] = stats;

    if (
      a.impressions < MIN_IMPRESSIONS ||
      b.impressions < MIN_IMPRESSIONS
    )
      continue;

    const diff = Math.abs(
      a.ctr - b.ctr
    );

    if (diff < MIN_CTR_DIFF) continue;

    const winner =
      a.ctr > b.ctr ? a : b;

    await finalizeExperiment(
      experiment,
      winner
    );
  }
}

/* =========================
   Helpers
========================= */

async function getVariantStats(
  experimentId: string
) {
  const interactions =
    await prisma.interaction.findMany({
      where: {
        metadata: {
          path: ["experimentId"],
          equals: experimentId,
        },
        type: {
          in: [
            "PROMO_IMPRESSION",
            "CLICK_PROMO",
          ],
        },
      },
      select: {
        type: true,
        metadata: true,
      },
    });

  const map = new Map<
    string,
    {
      variantId: string;
      promoLabel: string;
      impressions: number;
      clicks: number;
    }
  >();

  for (const i of interactions) {
    const m = i.metadata as any;
    if (!m.variantId) continue;

    if (!map.has(m.variantId)) {
      map.set(m.variantId, {
        variantId: m.variantId,
        promoLabel: m.promoLabel,
        impressions: 0,
        clicks: 0,
      });
    }

    const v = map.get(m.variantId)!;

    if (i.type === "PROMO_IMPRESSION")
      v.impressions++;

    if (i.type === "CLICK_PROMO")
      v.clicks++;
  }

  return Array.from(map.values()).map(
    (v) => ({
      ...v,
      ctr:
        v.impressions > 0
          ? v.clicks / v.impressions
          : 0,
    })
  );
}

async function finalizeExperiment(
  experiment: any,
  winner: any
) {
  // 1️⃣ Cerrar experimento
  await prisma.promoExperiment.update({
    where: { id: experiment.id },
    data: {
      isActive: false,
      endedAt: new Date(),
    },
  });

  // 2️⃣ Aplicar promo ganadora al item
  await prisma.menuItem.update({
    where: { id: experiment.itemId },
    data: {
      promoType: winner.promoType,
      promoLabel: winner.promoLabel,
    },
  });

  // 3️⃣ Notificar
  await prisma.notification.create({
    data: {
      venueId: experiment.venueId,
      type: "RULE_ACTION",
      title: "Experimento A/B finalizado",
      message: `La promo ganadora fue "${winner.promoLabel}"`,
    },
  });

  // 4️⃣ Log de auditoría
  await prisma.ruleExecutionLog.create({
    data: {
      venueId: experiment.venueId,
      ruleType: "AUTO_FEATURE_ITEM",
      activated: 1,
      deactivated: 0,
      details: {
        experimentId: experiment.id,
        winner: winner,
      },
    },
  });
}
