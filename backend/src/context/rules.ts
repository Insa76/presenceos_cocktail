import { ContextInput, ContextAction } from "./types.js";

/**
 * Qué interacción invalida qué acción sugerida
 * (si ya ocurrió la interacción → no sugerir)
 */
const ACTION_BLOCKERS: Record<string, string> = {
  VIEW_MENU: "VIEW_MENU",
  CALL_WAITER: "CALL_WAITER",
  REQUEST_BILL: "REQUEST_BILL",
};

/**
 * Evalúa reglas puras de contexto.
 * ❌ No accede a DB
 * ❌ No guarda estado
 * ✅ Solo decide QUÉ sugerir y con QUÉ prioridad
 */
export function evaluateRules(
  input: ContextInput
): ContextAction[] {
  const actions: ContextAction[] = [];

  /**
   * Helper: ¿la acción ya fue ejecutada?
   */
  const wasExecuted = (action: string) => {
    const blocker = ACTION_BLOCKERS[action];
    if (!blocker) return false;

    return input.interactions.includes(blocker);
  };

  /**
   * 👋 PRIORIDAD 40 — Reingreso
   */
  if (input.isReturning) {
    actions.push({
      type: "SHOW_MESSAGE",
      priority: 40,
      payload: {
        title: "¡Bienvenido de nuevo!",
        message: "Nos alegra verte otra vez 😊",
      },
    });
  }

  /**
   * 📍 PRIORIDAD 60 — Menú principal
   * Solo si:
   * - está en Mesa 1
   * - NO vio el menú todavía
   */
  if (
    input.zoneName === "Mesa 1" &&
    !wasExecuted("VIEW_MENU")
  ) {
    actions.push({
      type: "SUGGEST_ACTION",
      priority: 60,
      payload: {
        title: "Menú principal",
        action: "VIEW_MENU",
      },
    });
  }

  /**
   * ⏱️ PRIORIDAD 80 — Ayuda
   * Solo si:
   * - pasaron ≥ 3 minutos
   * - NO hubo interacciones
   * - NO llamó al mozo
   */
  if (
    input.minutesSinceStart >= 3 &&
    input.interactions.length === 0 &&
    !wasExecuted("CALL_WAITER")
  ) {
    actions.push({
      type: "SUGGEST_ACTION",
      priority: 80,
      payload: {
        title: "¿Necesitás ayuda?",
        action: "CALL_WAITER",
      },
    });
  }

  /**
   * 🔥 PRIORIDAD 100 — Cuenta
   * Solo si:
   * - pasaron ≥ 10 minutos
   * - NO pidió la cuenta
   */
  if (
    input.minutesSinceStart >= 10 &&
    !wasExecuted("REQUEST_BILL")
  ) {
    actions.push({
      type: "SUGGEST_ACTION",
      priority: 100,
      payload: {
        title: "¿Deseás pedir la cuenta?",
        action: "REQUEST_BILL",
      },
    });
  }

  /**
   * 🔢 Orden final por prioridad ascendente
   */
  return actions.sort(
    (a, b) => a.priority - b.priority
  );
}
