import { NotificationService } from "../integrations/notification.service.js";
import { ProcessExecution } from "../types.js";
import { generateId } from "../utils/id.js";
import { store } from "./store.js";
import { TemplateService } from "./template.service.js";

export class ExecutionService {
  private templateService = new TemplateService();
  private notificationService = new NotificationService();

  list() {
    return Array.from(store.executions.values());
  }

  start(templateId: string, startedBy: string) {
    const template = this.templateService.getById(templateId);

    const execution: ProcessExecution = {
      id: generateId(),
      templateId,
      startedBy,
      status: "running",
      currentStepIndex: 0,
      startedAt: new Date().toISOString(),
      logs: [{ timestamp: new Date().toISOString(), message: "Execution started", level: "info" }]
    };

    store.executions.set(execution.id, execution);

    template.triggers
      .filter((trigger) => trigger.type === "email")
      .forEach(async (trigger) => {
        const to = trigger.config.to ?? "ops@bizflow.local";
        await this.notificationService.sendTriggerEmail(
          to,
          `Trigger fired for process ${template.name}`,
          `Execution ${execution.id} started by ${startedBy}`
        );
      });

    return execution;
  }

  advance(executionId: string) {
    const execution = store.executions.get(executionId);
    if (!execution) throw new Error("Execution not found");

    const template = this.templateService.getById(execution.templateId);
    const nextStep = execution.currentStepIndex + 1;
    execution.currentStepIndex = nextStep;
    execution.logs.push({
      timestamp: new Date().toISOString(),
      message: `Moved to step ${nextStep}`,
      level: "info"
    });

    if (nextStep >= template.steps.length) {
      execution.status = "completed";
      execution.finishedAt = new Date().toISOString();
      execution.logs.push({
        timestamp: new Date().toISOString(),
        message: "Execution completed",
        level: "info"
      });
    }

    store.executions.set(execution.id, execution);
    return execution;
  }

  metrics() {
    const executions = this.list();
    const templates = Array.from(store.templates.values());

    return {
      totalExecutions: executions.length,
      completedExecutions: executions.filter((item) => item.status === "completed").length,
      activeExecutions: executions.filter((item) => item.status === "running").length,
      templates: templates.length,
      executionsByUser: executions.reduce<Record<string, number>>((acc, item) => {
        acc[item.startedBy] = (acc[item.startedBy] ?? 0) + 1;
        return acc;
      }, {})
    };
  }
}
