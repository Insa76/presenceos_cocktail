export function buildMenuAudioScript(menu: any) {
  const segments: {
    kind: "CATEGORY" | "ITEM";
    text: string;
  }[] = [];

  for (const category of menu.categories) {
    segments.push({
      kind: "CATEGORY",
      text: category.name,
    });

    for (const item of category.items) {
      let text = `${item.name}. Precio ${item.price} pesos.`;

      if (item.promoLabel) {
        text += ` ${item.promoLabel}.`;
      }

      segments.push({
        kind: "ITEM",
        text,
      });
    }
  }

  return {
    type: "MENU_AUDIO",
    segments,
  };
}
