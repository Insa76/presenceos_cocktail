import { prisma } from "../config/prisma.js";
import { mapActionToInteractionType } from "../utils/analyticsMapper.js";

export async function getAnalyticsByVenue() {
  // 1️⃣ Acciones mostradas (unique por sesión)
  const shown = await prisma.contextActionShown.groupBy({
    by: ["action", "sessionId"],
  });

  // 2️⃣ Traemos venue por sesión
  const sessions = await prisma.session.findMany({
    select: {
      id: true,
      zone: {
        select: {
          venue: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });

  const sessionVenueMap = new Map(
    sessions.map((s) => [s.id, s.zone.venue])
  );

  const shownMap = new Map<string, Set<string>>();

  for (const s of shown) {
    const venue = sessionVenueMap.get(s.sessionId);
    if (!venue) continue;

    const key = `${venue.id}|${s.action}`;
    if (!shownMap.has(key)) {
      shownMap.set(key, new Set());
    }
    shownMap.get(key)!.add(s.sessionId);
  }

  // 3️⃣ Interacciones ejecutadas (unique por sesión)
  const executed = await prisma.interaction.groupBy({
    by: ["type", "sessionId", "zoneId"],
  });

  const zoneVenueMap = new Map(
    sessions.map((s) => [s.id, s.zone.venue.id])
  );

  const executedMap = new Map<string, Set<string>>();

  for (const e of executed) {
    const venueId = zoneVenueMap.get(e.sessionId);
    if (!venueId) continue;

    const key = `${venueId}|${e.type}`;
    if (!executedMap.has(key)) {
      executedMap.set(key, new Set());
    }
    executedMap.get(key)!.add(e.sessionId);
  }

  // 4️⃣ Resultado final
  const result = [];

  for (const [key, shownSessions] of shownMap.entries()) {
    const [venueId, action] = key.split("|");

    const interactionType =
      mapActionToInteractionType(action);

    if (!interactionType) continue;

    const executedSessions =
      executedMap.get(`${venueId}|${interactionType}`) ??
      new Set();

    const shownCount = shownSessions.size;
    const executedCount = executedSessions.size;

    const venueName =
      sessions.find(
        (s) => s.zone.venue.id === venueId
      )?.zone.venue.name ?? "";

    result.push({
      venueId,
      venueName,
      action,
      shown: shownCount,
      executed: executedCount,
      effectiveness:
        shownCount > 0
          ? Number(
              (executedCount / shownCount).toFixed(2)
            )
          : 0,
    });
  }

  return result;
}
