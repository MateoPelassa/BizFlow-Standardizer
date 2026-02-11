import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../../src/app.js";

describe("Auth API", () => {
  it("registers a user", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "Admin User",
      email: "admin@bizflow.com",
      password: "Password123!",
      role: "admin"
    });

    expect(response.status).toBe(201);
    expect(response.body.token).toBeDefined();
  });
});
