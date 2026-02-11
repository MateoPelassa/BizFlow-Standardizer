import { Request, Response } from "express";
import { z } from "zod";
import { AuthService } from "../services/auth.service.js";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["admin", "manager", "user"]).optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const authService = new AuthService();

export const register = async (req: Request, res: Response) => {
  const payload = registerSchema.parse(req.body);
  const data = await authService.register(payload.name, payload.email, payload.password, payload.role);
  res.status(201).json(data);
};

export const login = async (req: Request, res: Response) => {
  const payload = loginSchema.parse(req.body);
  const data = await authService.login(payload.email, payload.password);
  res.status(200).json(data);
};
