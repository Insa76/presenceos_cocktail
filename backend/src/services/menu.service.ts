import { prisma } from "../config/prisma.js";

export async function getActiveMenuByVenue(
  venueId: string
) {
  const menu = await prisma.menu.findFirst({
    where: {
      venueId,
      isActive: true,
    },
    include: {
      categories: {
        orderBy: { order: "asc" },
        include: {
          items: {
            where: { isAvailable: true },
            orderBy: { name: "asc" },
            include: {
              tags: true,
            },
          },
        },
      },
    },
  });

  if (!menu) return null;

  return {
    id: menu.id,
    name: menu.name,
    categories: menu.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      items: cat.items.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: Number(item.price),
        imageUrl: item.imageUrl,
        isFeatured: item.isFeatured,
        tags: item.tags.map((t) => t.tag),
      })),
    })),
  };
}
