/**
 * Mapea acciones de UX → acciones de dominio
 * (las únicas que se persisten y analizan)
 */
export const ACTION_TO_INTERACTION: Record<string, string> = {
  OPEN_MENU: "VIEW_MENU",
  CALL_WAITER: "CALL_WAITER",
  REQUEST_BILL: "REQUEST_BILL",
};
