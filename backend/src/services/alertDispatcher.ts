import { prisma } from "../config/prisma.js";
import { sendToSlack } from "./alertSlack.js";
import { sendToWebhook } from "./alertWebhook.js";
import { isVenueMuted } from "./alertMute.service.js";

export async function dispatchAlert(alert: any) {
  if (!alert.venueId) return;

  // 🔕 MUTE CHECK
  const muted = await isVenueMuted(alert.venueId);
  if (muted) {
    console.log(
      `🔕 Alert muted for venue ${alert.venueId}`
    );
    return;
  }

  const webhooks = await prisma.venueWebhook.findMany({
    where: {
      venueId: alert.venueId,
      enabled: true,
    },
  });

  for (const hook of webhooks) {
    if (hook.type === "SLACK") {
      await sendToSlack(hook.url, alert);
    }

    if (hook.type === "GENERIC") {
      await sendToWebhook(hook.url, alert);
    }
  }
}
