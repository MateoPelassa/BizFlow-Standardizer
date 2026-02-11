import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { Role } from "../types.js";

export interface AuthRequest extends Request {
  auth?: {
    userId: string;
    role: Role;
    email: string;
  };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "Missing authorization header" });

  const [, token] = header.split(" ");
  try {
    const payload = jwt.verify(token, env.jwtSecret) as { sub: string; role: Role; email: string };
    req.auth = { userId: payload.sub, role: payload.role, email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const requireRole = (...roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.auth) return res.status(401).json({ message: "Unauthorized" });
    if (!roles.includes(req.auth.role)) return res.status(403).json({ message: "Forbidden" });
    return next();
  };
};
