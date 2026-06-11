import { prisma } from "../config/prisma.js";
import { getInsights } from "./insights.service.js";
import { alertsFromInsights } from "./alertsFromInsights.service.js";
import { dispatchAlert } from "./alertDispatcher.js";

import type { Insight } from "../types/insights.js";

const ALERT_COOLDOWN_MINUTES = 15;

export async function runAlerts(from: Date) {
  const now = new Date();

  const cooldownSince = new Date(
    now.getTime() - ALERT_COOLDOWN_MINUTES * 60 * 1000
  );

  // 1️⃣ Insights actuales
  const insights: Insight[] = await getInsights(from);

  // 2️⃣ Convertir insights → alertas candidatas
  const candidates = alertsFromInsights(insights);

  if (candidates.length === 0) return;

  // 3️⃣ Alertas recientes (anti-spam)
  const recentAlerts = await prisma.alert.findMany({
    where: {
      createdAt: { gte: cooldownSince },
    },
    select: {
      title: true,
    },
  });

  const recentTitles = new Set(
    recentAlerts.map((a) => a.title)
  );

  // 4️⃣ Persistir + despachar
  for (const alert of candidates) {
    if (recentTitles.has(alert.title)) continue;

    const created = await prisma.alert.create({
      data: {
        level: alert.level,
        title: alert.title,
        description: alert.description,
        context: alert.context ?? {},
      },
    });

    try {
      await dispatchAlert(created);
    } catch (err) {
      console.error("❌ Alert dispatch failed", err);
    }
  }
}
