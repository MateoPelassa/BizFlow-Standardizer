import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const LoginPage = () => {
  const [name, setName] = useState("Admin BizFlow");
  const [email, setEmail] = useState("admin@bizflow.com");
  const [password, setPassword] = useState("Password123!");
  const [mode, setMode] = useState<"login" | "register">("register");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (mode === "register") await register(name, email, password);
    else await login(email, password);
    navigate("/dashboard");
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 420, margin: "60px auto", display: "grid", gap: 10 }}>
      <h2>{mode === "register" ? "Registro" : "Iniciar sesión"}</h2>
      {mode === "register" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" />}
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
      <button type="submit">Continuar</button>
      <button type="button" onClick={() => setMode(mode === "register" ? "login" : "register")}>
        Cambiar a {mode === "register" ? "login" : "registro"}
      </button>
    </form>
  );
};
