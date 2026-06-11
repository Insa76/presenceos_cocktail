import { PromoType } from "@prisma/client";

/**
 * Determina promo visible para el cliente
 */
export function resolvePromoForItem(
  item: {
    isFeatured: boolean;
    featuredByRule: boolean;
    type: "DRINK" | "FOOD";
  },
  context: {
    hour: number;
  }
): {
  promoType: PromoType;
  promoLabel: string;
} | null {
  // 🍻 Happy Hour (bebidas destacadas por regla)
  if (
    item.type === "DRINK" &&
    item.isFeatured &&
    item.featuredByRule &&
    context.hour >= 18 &&
    context.hour < 21
  ) {
    return {
      promoType: "HAPPY_HOUR",
      promoLabel: "Happy Hour 🍻",
    };
  }

  // 🔥 Trending (destacado automático)
  if (
    item.isFeatured &&
    item.featuredByRule
  ) {
    return {
      promoType: "TRENDING",
      promoLabel: "🔥 Más pedido ahora",
    };
  }

  // ⭐ Recomendado (destacado manual)
  if (
    item.isFeatured &&
    !item.featuredByRule
  ) {
    return {
      promoType: "RECOMMENDED",
      promoLabel: "⭐ Recomendado",
    };
  }

  return null;
}
