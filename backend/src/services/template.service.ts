import { ProcessTemplate } from "../types.js";
import { generateId } from "../utils/id.js";
import { store } from "./store.js";

export class TemplateService {
  list() {
    return Array.from(store.templates.values());
  }

  getById(id: string) {
    const template = store.templates.get(id);
    if (!template) throw new Error("Template not found");
    return template;
  }

  create(payload: Omit<ProcessTemplate, "id" | "createdAt" | "updatedAt">) {
    const now = new Date().toISOString();
    const template: ProcessTemplate = {
      ...payload,
      id: generateId(),
      createdAt: now,
      updatedAt: now
    };
    store.templates.set(template.id, template);
    return template;
  }

  update(id: string, payload: Partial<ProcessTemplate>) {
    const current = this.getById(id);
    const updated: ProcessTemplate = {
      ...current,
      ...payload,
      id,
      updatedAt: new Date().toISOString()
    };
    store.templates.set(id, updated);
    return updated;
  }

  remove(id: string) {
    const exists = store.templates.delete(id);
    if (!exists) throw new Error("Template not found");
    return { deleted: true };
  }
}
