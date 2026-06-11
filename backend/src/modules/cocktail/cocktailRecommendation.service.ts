import { prisma } from "../../config/prisma.js";
import {
  CocktailProfileInput,
  CocktailRecommendation,
} from "./cocktail.types.js";

export class CocktailRecommendationService {

  async recommend(
    profile: CocktailProfileInput
  ): Promise<CocktailRecommendation[]> {

    const menuItems =
      await prisma.menuItem.findMany({
        where: {
          isActive: true,
          isAvailable: true,
          type: "DRINK",
        },
        include: {
          tags: true,
        },
      });

      console.log(
  "MENU ITEMS:",
  JSON.stringify(menuItems, null, 2)
);

    const results: CocktailRecommendation[] = [];

    for (const item of menuItems) {

      let score = 0;

      const tags =
        item.tags.map(
          (t) => t.tag.toLowerCase()
        );

      if (
        tags.includes(
          profile.primaryTag
        )
      ) {
        score += 2;
      }

      if (
        tags.includes(
          profile.secondaryTag
        )
      ) {
        score += 1;
      }

      if (score > 0) {

        results.push({
          name: item.name,
          description:
            item.description ?? "",
          score,
          
        });

      }
    }

    console.log(
  "PROFILE:",
  profile
);

console.log(
  "RESULTS:",
  results
);

    return results
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .slice(0, 3);
  }
}