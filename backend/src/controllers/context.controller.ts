import { Request, Response } from "express";
import { evaluateContext } from "../context/evaluator.js";
import { formatContext } from "../context/context.formatter.js";
import { trackImpressions } from "../context/impression.tracker.js";

export const getContext = async (
  req: Request,
  res: Response
) => {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      return res
        .status(400)
        .json({ error: "MISSING_SESSION_ID" });
    }

    const actions = await evaluateContext(sessionId);
    const context = formatContext(actions);

    /**
     * 🔍 Recolectar todos los items trackeables
     */
    const trackableItems = [
      context.primary,
      context.secondary,
      ...(context.info || []),
    ].filter(Boolean);

    /**
     * 🧠 Tracking automático de impresiones
     * (no bloquea la respuesta al cliente)
     */
    trackImpressions(sessionId, trackableItems).catch(
      (err) => {
        console.error(
          "⚠️ Impression tracking failed",
          err
        );
      }
    );

    return res.json({
      sessionId,
      generatedAt: new Date().toISOString(),
      context,
    });
  } catch (error) {
    console.error("🔥 context error", error);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
};
