import { Request, Response, NextFunction } from "express";
import { Role } from "@prisma/client";

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  req.user = {
    id: "demo-admin-id",
    name: "Admin Demo",
    email: "admin@presenceos.local",
    phone: null,
    role: Role.ADMIN,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  next();
}
