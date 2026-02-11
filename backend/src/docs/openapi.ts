export const openApiDoc = {
  openapi: "3.0.0",
  info: {
    title: "BizFlow Standardizer API",
    version: "1.0.0"
  },
  paths: {
    "/api/auth/register": { post: { summary: "Register user" } },
    "/api/auth/login": { post: { summary: "Login user" } },
    "/api/templates": {
      get: { summary: "List process templates" },
      post: { summary: "Create process template" }
    },
    "/api/executions/start": { post: { summary: "Start process execution" } },
    "/api/dashboard/metrics": { get: { summary: "Get KPI dashboard" } },
    "/api/reports/executions/export": { get: { summary: "Export CSV report" } }
  }
};
