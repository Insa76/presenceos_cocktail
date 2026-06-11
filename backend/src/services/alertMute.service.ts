import { prisma } from "../config/prisma.js";

/**
 * Determina si una hora está dentro de un rango
 * soporta overnight (23:00 → 08:00)
 */
function isTimeBetween(
  now: string,
  start: string,
  end: string
) {
  if (start < end) {
    return now >= start && now <= end;
  }

  // overnight
  return now >= start || now <= end;
}

/**
 * Evalúa si una alerta está silenciada
 * - por venue
 * - opcionalmente por regla específica
 */
export async function isAlertMuted(
  venueId: string,
  ruleKey?: string | null
): Promise<boolean> {
  const mutes = await prisma.venueAlertMute.findMany({
    where: {
      venueId,
      enabled: true,
      OR: [
        { ruleKey: null },       // mute global
        ruleKey
          ? { ruleKey }          // mute por regla
          : undefined,
      ].filter(Boolean) as any,
    },
  });

  if (!mutes.length) return false;

  const now = new Date();
  const day = now.getDay(); // 0–6
  const time = now
    .toTimeString()
    .slice(0, 5); // HH:mm

  for (const mute of mutes) {
    if (!mute.days.includes(day)) continue;

    if (
      isTimeBetween(
        time,
        mute.startTime,
        mute.endTime
      )
    ) {
      return true;
    }
  }

  return false;
}

export function isMuteActiveNow(mute: {
  startTime: string;
  endTime: string;
  days: number[];
}) {
  const now = new Date();
  const day = now.getDay(); // 0-6
  const time = now.toTimeString().slice(0, 5);

  if (!mute.days.includes(day)) {
    return false;
  }

  return isTimeBetween(
    time,
    mute.startTime,
    mute.endTime
  );
}

export async function isVenueMuted(
  venueId: string
): Promise<boolean> {
  const mutes = await prisma.venueAlertMute.findMany({
    where: {
      venueId,
      enabled: true,
    },
  });

  if (!mutes.length) return false;

  const now = new Date();
  const day = now.getDay(); // 0-6
  const time = now.toTimeString().slice(0, 5);

  for (const mute of mutes) {
    if (!mute.days.includes(day)) continue;

    if (
      isTimeBetween(
        time,
        mute.startTime,
        mute.endTime
      )
    ) {
      return true;
    }
  }

  return false;
}
