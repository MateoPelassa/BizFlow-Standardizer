import { useEffect, useState } from "react";
import { api } from "../api/client";

interface Execution {
  id: string;
  templateId: string;
  status: string;
  currentStepIndex: number;
}

export const ExecutionsPage = () => {
  const [executions, setExecutions] = useState<Execution[]>([]);

  const load = () => api.get("/executions").then((res) => setExecutions(res.data));

  useEffect(() => {
    load();
  }, []);

  return (
    <section>
      <h2>Motor de ejecución</h2>
      <p>Logs y seguimiento de procesos en curso y completados.</p>
      <ul>
        {executions.map((execution) => (
          <li key={execution.id}>
            {execution.templateId} - {execution.status} (paso {execution.currentStepIndex})
          </li>
        ))}
      </ul>
      <button onClick={() => api.get("/reports/executions/export")}>Exportar reporte CSV</button>
    </section>
  );
};
