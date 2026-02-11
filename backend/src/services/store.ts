import { ProcessExecution, ProcessTemplate, User } from "../types.js";

export const store = {
  users: new Map<string, User>(),
  templates: new Map<string, ProcessTemplate>(),
  executions: new Map<string, ProcessExecution>()
};
