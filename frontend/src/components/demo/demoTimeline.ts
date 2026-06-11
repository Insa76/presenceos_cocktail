// src/demo/demoTimeline.ts

export type DemoAction =
  | "VIEW_MENU"
  | "CALL_WAITER"
  | "REQUEST_BILL";

export type DemoStep = {
  at: number;               // segundo absoluto
  mesa: 1 | 2;
  action?: DemoAction;
  message?: string;
  conversion?: number;
};

export const DEMO_TIMELINE: DemoStep[] = [
  // ─── MESA 2 (con PresenceOS) ─────────────────────

  { at: 1, mesa: 2, message: "📱 Cliente escanea el QR" },
  { at: 3, mesa: 2, action: "VIEW_MENU", conversion: 12 },

  { at: 6, mesa: 2, message: "🤖 PresenceOS detecta indecisión" },
  { at: 8, mesa: 2, action: "CALL_WAITER", conversion: 22 },

  { at: 12, mesa: 2, message: "💡 Sugerencia contextual automática" },
  { at: 15, mesa: 2, action: "REQUEST_BILL", conversion: 38 },

  // ─── MESA 1 (sin PresenceOS) ─────────────────────

  { at: 4, mesa: 1, message: "⏳ Cliente espera sin asistencia" },
  { at: 10, mesa: 1, conversion: 6 },
  { at: 16, mesa: 1, message: "❌ Oportunidad perdida" },
];
