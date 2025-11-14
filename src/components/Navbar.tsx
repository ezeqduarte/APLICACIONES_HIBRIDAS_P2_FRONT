import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-zinc-900 text-zinc-100 p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">
        BloguiGamer
      </Link>

      {user ? (
        <div className="flex items-center gap-4">
          <span className="text-red-400 font-semibold">
            Hola {user.username} 👋
          </span>
          <button
            onClick={logout}
            className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
          >
            Salir
          </button>
        </div>
      ) : (
        <Link
          to="/login"
          className="bg-red-600 px-4 py-1 rounded hover:bg-red-700"
        >
          Iniciar Sesión
        </Link>
      )}
    </nav>
  );
}