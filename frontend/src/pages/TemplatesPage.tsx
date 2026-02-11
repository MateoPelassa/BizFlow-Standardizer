import { FormEvent, useEffect, useState } from "react";
import { api } from "../api/client";
import { ProcessTemplate } from "../types";

export const TemplatesPage = () => {
  const [templates, setTemplates] = useState<ProcessTemplate[]>([]);
  const [name, setName] = useState("Proceso de ventas");
  const [description, setDescription] = useState("Pipeline estándar para ventas B2B");

  const load = () => api.get("/templates").then((res) => setTemplates(res.data));

  useEffect(() => {
    load();
  }, []);

  const createTemplate = async (e: FormEvent) => {
    e.preventDefault();
    await api.post("/templates", {
      name,
      description,
      steps: [
        { id: "s1", name: "Calificar lead", description: "Analizar lead", roleRequired: "manager" },
        { id: "s2", name: "Enviar propuesta", description: "Propuesta comercial", roleRequired: "user" }
      ],
      triggers: [{ type: "email", config: { to: "ops@bizflow.com" } }]
    });
    await load();
  };

  return (
    <section>
      <h2>Plantillas de procesos</h2>
      <form onSubmit={createTemplate} style={{ display: "grid", gap: 8, maxWidth: 500 }}>
        <input value={name} onChange={(event) => setName(event.target.value)} />
        <textarea value={description} onChange={(event) => setDescription(event.target.value)} />
        <button type="submit">Crear plantilla</button>
      </form>

      <ul>
        {templates.map((template) => (
          <li key={template.id}>
            <strong>{template.name}</strong> - {template.description}
          </li>
        ))}
      </ul>
    </section>
  );
};
