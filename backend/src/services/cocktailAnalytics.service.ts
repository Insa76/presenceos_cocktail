import { prisma } from "../config/prisma.js";

export type CocktailAnalytics = {
  name: string;
  recommended: number;
  selected: number;
  conversion: number;
};

export async function getCocktailAnalytics(): Promise<
  CocktailAnalytics[]
> {

  const recommendations =
    await prisma.recommendation.findMany({
      include: {
        menuItem: true,
      },
    });

  const statsMap =
    new Map<string, CocktailAnalytics>();

  for (const recommendation of recommendations) {

    const cocktailName =
      recommendation.menuItem.name;

    if (!statsMap.has(cocktailName)) {

      statsMap.set(
        cocktailName,
        {
          name: cocktailName,
          recommended: 0,
          selected: 0,
          conversion: 0,
        }
      );

    }

    const current =
      statsMap.get(cocktailName)!;

    current.recommended++;

    if (
      recommendation.selected
    ) {
      current.selected++;
    }
  }

  const result =
    Array.from(statsMap.values());

  result.forEach((item) => {

    item.conversion =
      item.recommended > 0
        ? Number(
            (
              (item.selected /
                item.recommended) *
              100
            ).toFixed(2)
          )
        : 0;

  });

  return result.sort(
    (a, b) =>
      b.recommended -
      a.recommended
  );
}