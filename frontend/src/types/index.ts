export type Role = "admin" | "manager" | "user";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface ProcessTemplate {
  id: string;
  name: string;
  description: string;
  steps: { id: string; name: string; description: string; roleRequired: Role }[];
  triggers: { type: string; config: Record<string, string> }[];
}

export interface Metrics {
  totalExecutions: number;
  completedExecutions: number;
  activeExecutions: number;
  templates: number;
  executionsByUser: Record<string, number>;
}
