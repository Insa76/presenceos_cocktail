import { prisma } from "../config/prisma.js";
import { isMuteActiveNow } from "./alertMute.service.js";

/**
 * Reactiva automáticamente mutes
 * cuya ventana ya terminó
 */
export async function autoUnmuteExpired() {
  const mutes = await prisma.venueAlertMute.findMany({
    where: {
      enabled: true,
    },
  });

  for (const mute of mutes) {
    const stillActive = isMuteActiveNow(mute);

    if (!stillActive) {
      await prisma.$transaction([
        prisma.venueAlertMute.update({
          where: { id: mute.id },
          data: { enabled: false },
        }),

        prisma.alertMuteLog.create({
          data: {
            muteId: mute.id,
            action: "UNMUTE",
            performedBy: "system",
            reason:
              "Ventana de mute finalizada",
          },
        }),
      ]);
    }
  }
}
