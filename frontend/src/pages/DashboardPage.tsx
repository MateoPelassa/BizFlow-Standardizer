import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Metrics } from "../types";

export const DashboardPage = () => {
  const [metrics, setMetrics] = useState<Metrics>();

  useEffect(() => {
    api.get("/dashboard/metrics").then((response) => setMetrics(response.data));
  }, []);

  if (!metrics) return <p>Cargando métricas...</p>;

  return (
    <section>
      <h2>KPIs operativos</h2>
      <ul>
        <li>Total ejecuciones: {metrics.totalExecutions}</li>
        <li>Completadas: {metrics.completedExecutions}</li>
        <li>Activas: {metrics.activeExecutions}</li>
        <li>Plantillas: {metrics.templates}</li>
      </ul>
      <h3>Ejecuciones por usuario</h3>
      <pre>{JSON.stringify(metrics.executionsByUser, null, 2)}</pre>
    </section>
  );
};
