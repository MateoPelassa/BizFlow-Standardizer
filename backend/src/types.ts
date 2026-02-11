export type Role = "admin" | "manager" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  createdAt: string;
}

export interface Trigger {
  type: "email" | "calendar" | "payment";
  config: Record<string, string>;
}

export interface ProcessStep {
  id: string;
  name: string;
  description: string;
  roleRequired: Role;
  condition?: string;
  automated?: boolean;
}

export interface ProcessTemplate {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  steps: ProcessStep[];
  triggers: Trigger[];
  createdAt: string;
  updatedAt: string;
}

export interface ProcessExecution {
  id: string;
  templateId: string;
  startedBy: string;
  status: "pending" | "running" | "completed" | "failed";
  currentStepIndex: number;
  startedAt: string;
  finishedAt?: string;
  logs: { timestamp: string; message: string; level: "info" | "error" }[];
}
