let sessionCounter = 1;

export function simulateTouch() {
  return {
    sessionId: `demo-session-${sessionCounter++}`,
    venue: "Demo Venue",
    zone: "Mesa 1",
    startedAt: new Date(),
  };
}

export function simulateContext(
  sessionId: string,
  minutesSinceStart: number,
  interactions: string[]
) {
  const actions = [];

  // 📍 Menú (si no lo vio)
  if (!interactions.includes("VIEW_MENU")) {
    actions.push({
      type: "SUGGEST_ACTION",
      title: "Ver menú",
      action: "VIEW_MENU",
      priority: 60,
    });
  }

  // ⏱️ Ayuda a los 3 min
  if (
    minutesSinceStart >= 3 &&
    !interactions.includes("CALL_WAITER")
  ) {
    actions.push({
      type: "SUGGEST_ACTION",
      title: "¿Necesitás ayuda?",
      action: "CALL_WAITER",
      priority: 80,
    });
  }

  // 🔥 Cuenta a los 10 min
  if (
    minutesSinceStart >= 10 &&
    !interactions.includes("REQUEST_BILL")
  ) {
    actions.push({
      type: "SUGGEST_ACTION",
      title: "Pedir la cuenta",
      action: "REQUEST_BILL",
      priority: 100,
    });
  }

  return {
    sessionId,
    actions: actions.sort(
      (a, b) => a.priority - b.priority
    ),
  };
}

export function simulateInteraction(action: string) {
  console.log("Interaction:", action);
}
