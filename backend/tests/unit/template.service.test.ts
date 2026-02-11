import { describe, expect, it } from "vitest";
import { TemplateService } from "../../src/services/template.service.js";

describe("TemplateService", () => {
  it("creates and lists templates", () => {
    const service = new TemplateService();

    const template = service.create({
      name: "Sales Pipeline",
      description: "Standard sales process",
      createdBy: "tester",
      steps: [
        {
          id: "step-1",
          name: "Lead Qualification",
          description: "Validate lead profile",
          roleRequired: "manager"
        }
      ],
      triggers: [{ type: "email", config: { to: "ops@test.com" } }]
    });

    expect(template.id).toBeDefined();
    expect(service.list().length).toBeGreaterThan(0);
  });
});
