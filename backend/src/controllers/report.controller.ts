import { Request, Response } from "express";
import { Parser } from "json2csv";
import { store } from "../services/store.js";

export const exportExecutions = (_req: Request, res: Response) => {
  const parser = new Parser();
  const data = Array.from(store.executions.values()).map((execution) => ({
    id: execution.id,
    templateId: execution.templateId,
    startedBy: execution.startedBy,
    status: execution.status,
    startedAt: execution.startedAt,
    finishedAt: execution.finishedAt ?? ""
  }));

  const csv = parser.parse(data);
  res.header("Content-Type", "text/csv");
  res.attachment("executions-report.csv");
  res.send(csv);
};
