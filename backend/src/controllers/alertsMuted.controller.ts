import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { isMuteActiveNow } from "../services/alertMute.service.js";

function isTimeBetween(
  now: string,
  start: string,
  end: string
) {
  if (start < end) {
    return now >= start && now <= end;
  }
  return now >= start || now <= end;
}

export async function getActiveMutedAlerts(
  req: Request,
  res: Response
) {
  const now = new Date();
  const day = now.getDay(); // 0–6
  const time = now.toTimeString().slice(0, 5);

  const mutes = await prisma.venueAlertMute.findMany({
    where: {
      enabled: true,
    },
    include: {
      venue: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  const active = mutes.filter((mute) => {
    if (!mute.days.includes(day)) return false;
    return isTimeBetween(
      time,
      mute.startTime,
      mute.endTime
    );
  });

  return res.json({
    generatedAt: now,
    activeMutes: active.map((m) => ({
      id: m.id,
      venue: m.venue
        ? {
            id: m.venue.id,
            name: m.venue.name,
          }
        : null,
      ruleKey: m.ruleKey ?? "ALL",
      days: m.days,
      startTime: m.startTime,
      endTime: m.endTime,
    })),
  });
}

export async function disableAlertMute(
  req: Request,
  res: Response
) {
  const { id } = req.params;

  if (!id) {
    return res
      .status(400)
      .json({ error: "MISSING_MUTE_ID" });
  }

  const mute = await prisma.venueAlertMute.findUnique({
    where: { id },
  });

  if (!mute) {
    return res
      .status(404)
      .json({ error: "MUTE_NOT_FOUND" });
  }

  if (!mute.enabled) {
    return res.json({
      ok: true,
      alreadyDisabled: true,
    });
  }

  await prisma.venueAlertMute.update({
    where: { id },
    data: { enabled: false },
  });

  return res.json({
    ok: true,
    disabledAt: new Date(),
  });
}

export async function enableAlertMute(
  req: Request,
  res: Response
) {
  const { id } = req.params;

  if (!id) {
    return res
      .status(400)
      .json({ error: "MISSING_MUTE_ID" });
  }

  const mute = await prisma.venueAlertMute.findUnique({
    where: { id },
  });

  if (!mute) {
    return res
      .status(404)
      .json({ error: "MUTE_NOT_FOUND" });
  }

  if (mute.enabled) {
    return res.json({
      ok: true,
      alreadyEnabled: true,
    });
  }

  await prisma.venueAlertMute.update({
    where: { id },
    data: { enabled: true },
  });

  return res.json({
    ok: true,
    enabledAt: new Date(),
  });
}

export async function getActiveMuteCount(
  req: Request,
  res: Response
) {
  const mutes = await prisma.venueAlertMute.findMany({
    where: {
      enabled: true,
    },
  });

  let activeCount = 0;

  for (const mute of mutes) {
    if (isMuteActiveNow(mute)) {
      activeCount++;
    }
  }

  return res.json({
    active: activeCount,
  });
}

export async function getMuteLogs(muteId: string) {
  return prisma.alertMuteLog.findMany({
    where: { muteId },
    orderBy: { createdAt: "desc" },
  });
}


