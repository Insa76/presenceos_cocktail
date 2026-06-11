import { InteractionType } from "@prisma/client";

/**
 * Traduce acción UX → interacción dominio
 */
export function mapActionToInteractionType(
  action: string
): InteractionType | null {
  switch (action) {
    case "OPEN_MENU":
      return InteractionType.VIEW_MENU;

    case "CALL_WAITER":
      return InteractionType.CALL_WAITER;

    case "REQUEST_BILL":
      return InteractionType.REQUEST_BILL;

    default:
      return null;
  }
}
