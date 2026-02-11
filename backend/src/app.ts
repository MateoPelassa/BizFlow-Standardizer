import cors from "cors";
import express from "express";
import helmet from "helmet";
import { ZodError } from "zod";
import { router } from "./routes/index.js";
import { openApiDoc } from "./docs/openapi.js";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/docs", (_req, res) => {
  res.json(openApiDoc);
});

app.use("/api", router);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof ZodError) {
    return res.status(400).json({ message: "Validation error", issues: error.issues });
  }

  if (error instanceof Error) {
    return res.status(400).json({ message: error.message });
  }

  return res.status(500).json({ message: "Unexpected error" });
});
