import { prisma } from "../../config/prisma.js";
import { CocktailRecommendationService } from "./cocktailRecommendation.service.js";
import { CocktailProfileInput } from "./cocktail.types.js";

export class CocktailService {
  private recommendationService =
    new CocktailRecommendationService();

  async generateRecommendations(
    sessionId: string,
    profile: CocktailProfileInput,
  ) {

    console.log("SESSION ID:", sessionId);
    console.log("PROFILE:", profile);

    //
    // 1. Buscar sesión
    //

    const session =
      await prisma.session.findUnique({
        where: {
          id: sessionId,
        },
      });

    //
    // 2. Obtener recomendaciones
    //

    const recommendations =
      await this.recommendationService
        .recommend(profile);

    //
    // 3. Modo demo
    //

    if (!session) {

  console.warn(
    "Session not found, creating demo session"
  );

  const demoZone =
    await prisma.zone.findFirst();

  if (!demoZone) {
    return recommendations;
  }

  const createdSession =
    await prisma.session.create({
      data: {
        id: sessionId,
        deviceId: "demo-device",
        zoneId: demoZone.id,
      },
    });

  console.log(
    "Demo session created:",
    createdSession.id
  );
}

    //
    // 4. Registrar interacción
    //

    await prisma.interaction.create({
      data: {
        sessionId,
        type: "TASTE_PROFILE_COMPLETED",
        metadata: {
  primaryTag: profile.primaryTag,
  secondaryTag: profile.secondaryTag,
},
      },
    });

    //
    // 5. Guardar recomendaciones
    //

    for (const recommendation of recommendations) {

      const menuItem =
        await prisma.menuItem.findFirst({
          where: {
            name: recommendation.name,
          },
        });

      if (!menuItem) continue;

      await prisma.recommendation.create({
        data: {
          sessionId,
          menuItemId: menuItem.id,
          score: recommendation.score,
          reason: recommendation.description,
        },
      });
    }

    //
    // 6. Analytics
    //

    await prisma.interaction.create({
      data: {
        sessionId,
        type: "COCKTAIL_RECOMMENDED",
        metadata: JSON.parse(
  JSON.stringify({
    recommendations,
  })
),
      },
    });

    return recommendations;
  }
}