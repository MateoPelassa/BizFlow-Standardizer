import { Request, Response } from "express";
import { z } from "zod";
import { TemplateService } from "../services/template.service.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

const service = new TemplateService();

const templateSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(5),
  steps: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string(),
      roleRequired: z.enum(["admin", "manager", "user"]),
      condition: z.string().optional(),
      automated: z.boolean().optional()
    })
  ),
  triggers: z.array(
    z.object({
      type: z.enum(["email", "calendar", "payment"]),
      config: z.record(z.string())
    })
  )
});

export const listTemplates = (_req: Request, res: Response) => {
  res.json(service.list());
};

export const getTemplate = (req: Request, res: Response) => {
  res.json(service.getById(req.params.id));
};

export const createTemplate = (req: AuthRequest, res: Response) => {
  const payload = templateSchema.parse(req.body);
  const template = service.create({
    ...payload,
    createdBy: req.auth?.userId ?? "system"
  });

  res.status(201).json(template);
};

export const updateTemplate = (req: Request, res: Response) => {
  res.json(service.update(req.params.id, req.body));
};

export const deleteTemplate = (req: Request, res: Response) => {
  res.json(service.remove(req.params.id));
};
