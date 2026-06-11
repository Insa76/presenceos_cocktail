import { Request, Response, NextFunction } from "express";

/**
 * Middleware global de errores
 * 
 * ✔️ Centraliza errores
 * ✔️ Evita try/catch repetidos
 * ✔️ Loguea sin romper la app
 */
export function errorMiddleware(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error("🔥 Unhandled error:", err);

  return res.status(500).json({
    error: "INTERNAL_ERROR",
    message:
      process.env.NODE_ENV === "development"
        ? err?.message
        : undefined,
  });
}
