import { prisma } from "../config/prisma.js";
import { evaluateRules } from "./rules.js";
import { ACTION_TO_INTERACTION } from "./actionMapper.js";

export async function evaluateContext(sessionId: string) {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      zone: true,
      interactions: true,
      shownActions: true,
    },
  });

  if (!session) return [];

  const now = new Date();
  const minutesSinceStart =
    (now.getTime() - session.startedAt.getTime()) / 1000 / 60;

  const contextInput = {
    sessionId: session.id,
    isReturning: session.isReturning,
    zoneName: session.zone.name,
    startedAt: session.startedAt,
    minutesSinceStart,
    interactions: session.interactions.map((i) => i.type),
  };

  const actions = evaluateRules(contextInput);

  // 🔐 Acciones ya mostradas (para no repetir)
  const alreadyShown = new Set(
    session.shownActions.map((a) => a.action)
  );

  // 💾 Persistir acciones mostradas (NORMALIZADAS)
  const toPersist = actions
    .filter(
      (a) =>
        a.type === "SUGGEST_ACTION" &&
        a.payload &&
        "action" in a.payload
    )
    .map((a) => {
      const rawAction = (a.payload as { action: string }).action;
      const normalized =
        ACTION_TO_INTERACTION[rawAction] ?? rawAction;    

      return {
        sessionId: session.id,
        action: normalized,
        priority: a.priority,
      };
    })
    .filter((a) => !alreadyShown.has(a.action));

  if (toPersist.length > 0) {
    await prisma.contextActionShown.createMany({
      data: toPersist,
      skipDuplicates: true,
    });
  }

  return actions;
}
