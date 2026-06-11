import { prisma } from "../../config/prisma";

export class CocktailSelectionService {

  async selectCocktail(
    sessionId: string,
    cocktailName: string
  ) {

    const menuItem =
      await prisma.menuItem.findFirst({
        where: {
          name: cocktailName,
        },
      });

    if (!menuItem) {
      throw new Error(
        "Cocktail not found"
      );
    }

    await prisma.recommendation.updateMany({
      where: {
        sessionId,
        menuItemId: menuItem.id,
      },
      data: {
        selected: true,
      },
    });

    await prisma.interaction.create({
      data: {
        sessionId,
        type: "COCKTAIL_SELECTED",
        metadata: {
          cocktailName,
        },
      },
    });

    return {
      success: true,
    };
  }
}