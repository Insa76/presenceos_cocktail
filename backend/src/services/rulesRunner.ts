import { prisma } from "../config/prisma.js";
import { runAutoFeatureRules } from "./autoFeatureRules.service.js";
import { autoPickPromoWinner } from "./promoABAutoPick.service.js";

/**
 * Runner principal de reglas automáticas
 * - Destacados automáticos
 * - Auto-pick winner de A/B testing
 *
 * Pensado para ejecutarse:
 * - por cron
 * - por worker
 * - cada X minutos
 */
export async function runRules() {
  console.log("⚙️ Running rules engine");

  try {
    // 1️⃣ Obtener venues activos
    const venues = await prisma.venue.findMany({
      select: { id: true, name: true },
    });

    for (const venue of venues) {
      try {
        console.log(
          `➡️ Venue ${venue.name} (${venue.id})`
        );

        // 2️⃣ Reglas automáticas de destacados
        const featureResult =
          await runAutoFeatureRules(
            venue.id
          );

        console.log(
          "   ⭐ Auto-feature result",
          featureResult
        );

        // 3️⃣ Auto-pick winner A/B
        await autoPickPromoWinner(
          venue.id
        );

        console.log(
          "   🏆 Auto-pick winner executed"
        );
      } catch (venueError) {
        console.error(
          `🔥 Error processing venue ${venue.id}`,
          venueError
        );
      }
    }

    console.log("✅ Rules engine finished");
  } catch (error) {
    console.error(
      "🔥 Rules engine fatal error",
      error
    );
  }
}
