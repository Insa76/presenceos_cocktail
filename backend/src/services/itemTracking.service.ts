import { prisma } from "../config/prisma.js";
import { InteractionType } from "@prisma/client";

type TrackItemViewInput = {
  sessionId: string;
  venueId: string;
  itemId: string;
  itemName: string;
  categoryId: string;
};

export async function trackItemView(
  input: TrackItemViewInput
) {
  const {
    sessionId,
    venueId,
    itemId,
    itemName,
    categoryId,
  } = input;

  await prisma.interaction.create({
    data: {
      sessionId,
      type: InteractionType.CUSTOM,
      metadata: {
        event: "ITEM_VIEW",
        venueId,
        itemId,
        itemName,
        categoryId,
      },
    },
  });
}
