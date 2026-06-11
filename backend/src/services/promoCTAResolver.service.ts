import { PromoType } from "@prisma/client";

export function resolvePromoCTA(
  promoType: PromoType
): {
  label: string;
  action: "CLICK_PROMO" | "VIEW_PROMO_ITEM";
} {
  switch (promoType) {
    case "HAPPY_HOUR":
      return {
        label: "Pedilo ahora",
        action: "CLICK_PROMO",
      };

    case "TRENDING":
      return {
        label: "Ver por qué lo eligen",
        action: "VIEW_PROMO_ITEM",
      };

    case "RECOMMENDED":
      return {
        label: "Recomendado por la casa",
        action: "VIEW_PROMO_ITEM",
      };

    default:
      return {
        label: "Ver más",
        action: "VIEW_PROMO_ITEM",
      };
  }
}
