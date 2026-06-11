import { ContextAction } from "./types.js";

/**
 * Acciones incompatibles entre sí.
 * Si una acción está como PRIMARY,
 * las listadas NO pueden aparecer como SECONDARY.
 */
const ACTION_EXCLUSIONS: Record<string, string[]> = {
  REQUEST_BILL: ["VIEW_MENU", "CALL_WAITER"],
  VIEW_MENU: [],
  CALL_WAITER: [],
};

type ContextItem = {
  id: string;
  kind: "ACTION" | "MESSAGE";
  priority: number;

  ui: {
    component: "PRIMARY_BUTTON" | "SECONDARY_BUTTON" | "INFO_CARD";
    emphasis: "HIGH" | "MEDIUM" | "LOW";
  };

  content: {
    title: string;
    subtitle?: string;
  };

  action?: {
    type: string;
    payload?: Record<string, any>;
  };

  tracking: {
    impressionEvent: string;
    actionEvent?: string;
  };
};

type ContextOutput = {
  primary: ContextItem | null;
  secondary: ContextItem | null;
  info: ContextItem[];
};

export function formatContext(actions: ContextAction[]): ContextOutput {
  // Ordenamos por prioridad descendente
  const sorted = [...actions].sort((a, b) => b.priority - a.priority);

  let primary: ContextItem | null = null;
  let secondary: ContextItem | null = null;
  const info: ContextItem[] = [];

  // Helper para saber si una acción está excluida
  const isExcluded = (primaryAction: string, candidateAction: string) => {
    const exclusions = ACTION_EXCLUSIONS[primaryAction] || [];
    return exclusions.includes(candidateAction);
  };

  for (const action of sorted) {
    /**
     * 🟦 MENSAJES (no compiten con acciones)
     */
    if (action.type === "SHOW_MESSAGE") {
      info.push({
        id: action.payload.title.toLowerCase().replace(/\s+/g, "-"),
        kind: "MESSAGE",
        priority: action.priority,
        ui: {
          component: "INFO_CARD",
          emphasis: "LOW",
        },
        content: {
          title: action.payload.title,
          subtitle: action.payload.message,
        },
        tracking: {
          impressionEvent: `SHOW_${action.payload.title
            .toUpperCase()
            .replace(/\s+/g, "_")}`,
        },
      });
      continue;
    }

    /**
     * 🟥 ACCIONES
     */
    if (action.type === "SUGGEST_ACTION") {
      const actionType = action.payload.action;

      // PRIMARY
      if (!primary) {
        primary = {
          id: actionType.toLowerCase(),
          kind: "ACTION",
          priority: action.priority,
          ui: {
            component: "PRIMARY_BUTTON",
            emphasis: "HIGH",
          },
          content: {
            title: action.payload.title,
          },
          action: {
            type: actionType,
          },
          tracking: {
            impressionEvent: `SHOW_${actionType}`,
            actionEvent: `CLICK_${actionType}`,
          },
        };
        continue;
      }
    }
  }

  return {
    primary,
    secondary,
    info,
  };
}
