import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import {
  createTemplate,
  deleteTemplate,
  getTemplate,
  listTemplates,
  updateTemplate
} from "../controllers/template.controller.js";
import {
  advanceExecution,
  listExecutions,
  metrics,
  startExecution
} from "../controllers/execution.controller.js";
import { exportExecutions } from "../controllers/report.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.middleware.js";

export const router = Router();

router.get("/health", (_req, res) => res.json({ status: "ok" }));

router.post("/auth/register", register);
router.post("/auth/login", login);

router.get("/templates", requireAuth, listTemplates);
router.get("/templates/:id", requireAuth, getTemplate);
router.post("/templates", requireAuth, requireRole("admin", "manager"), createTemplate);
router.put("/templates/:id", requireAuth, requireRole("admin", "manager"), updateTemplate);
router.delete("/templates/:id", requireAuth, requireRole("admin"), deleteTemplate);

router.get("/executions", requireAuth, listExecutions);
router.post("/executions/start", requireAuth, startExecution);
router.patch("/executions/:id/advance", requireAuth, advanceExecution);
router.get("/dashboard/metrics", requireAuth, metrics);

router.get("/reports/executions/export", requireAuth, requireRole("admin", "manager"), exportExecutions);
