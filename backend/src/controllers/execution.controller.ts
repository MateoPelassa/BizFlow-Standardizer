import { Request, Response } from "express";
import { z } from "zod";
import { AuthRequest } from "../middleware/auth.middleware.js";
import { ExecutionService } from "../services/execution.service.js";

const service = new ExecutionService();

const startSchema = z.object({ templateId: z.string() });

export const listExecutions = (_req: Request, res: Response) => {
  res.json(service.list());
};

export const startExecution = (req: AuthRequest, res: Response) => {
  const payload = startSchema.parse(req.body);
  const execution = service.start(payload.templateId, req.auth?.userId ?? "system");
  res.status(201).json(execution);
};

export const advanceExecution = (req: Request, res: Response) => {
  res.json(service.advance(req.params.id));
};

export const metrics = (_req: Request, res: Response) => {
  res.json(service.metrics());
};
