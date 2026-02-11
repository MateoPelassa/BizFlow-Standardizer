import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <header style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <h1>BizFlow Standardizer</h1>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/templates">Templates</Link>
          <Link to="/executions">Ejecuciones</Link>
        </nav>
        <div>
          {user?.name} ({user?.role}) <button onClick={logout}>Salir</button>
        </div>
      </header>
      <Outlet />
    </div>
  );
};
