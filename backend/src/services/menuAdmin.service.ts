import { prisma } from "../config/prisma.js";

export async function setItemFeatured(
  itemId: string,
  isFeatured: boolean
) {
  const item = await prisma.menuItem.update({
    where: { id: itemId },
    data: {
      isFeatured,
    },
  });

  return item;
}
