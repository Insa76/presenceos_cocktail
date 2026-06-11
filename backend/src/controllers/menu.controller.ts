import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export const getMenuByVenue = async (
  req: Request,
  res: Response
) => {
  try {
    const { venueId } = req.params;

    const menu = await prisma.menu.findFirst({
      where: {
        venueId,
        isActive: true,
      },
      include: {
        categories: {
          include: {
            items: {
              where: {
                isActive: true,
              },
              include: {
                tags: true, // 👈 relación
              },
            },
          },
        },
      },
    });

    if (!menu) {
      return res
        .status(404)
        .json({ error: "MENU_NOT_FOUND" });
    }

    return res.json({
      id: menu.id,
      name: menu.name,
      categories: menu.categories.map(
        (category) => ({
          id: category.id,
          name: category.name,
          items: category.items.map(
            (item) => ({
              id: item.id,
              name: item.name,
              description:
                item.description ?? undefined,
              price: Number(item.price),
              imageUrl:
                item.imageUrl ?? undefined,
              isFeatured: item.isFeatured,

              // ✅ TAGS APLANADOS
              tags: item.tags.map(
                (tag) => tag.tag
              ),

              promoLabel:
                item.promoLabel ?? null,
              promoCTA: item.promoCTA ?? null,
            })
          ),
        })
      ),
    });
  } catch (err) {
    console.error("🔥 getMenu error", err);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
};
