import { ArrowLeftStartOnRectangleIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-zinc-950 text-zinc-100 p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">
        BloguiGamer
      </Link>

      {user ? (
        <div className="flex items-center gap-4">
          <Link to="/profile"  className="flex gap-2 bg-gray-600 px-3 py-1 rounded hover:bg-gray-500">
            Perfil
            <UserCircleIcon className="w-6 h-6"></UserCircleIcon>
          </Link>
          <button
            onClick={logout}
            className="flex gap-2 cursor cursor-pointer bg-red-600 px-3 py-1 rounded hover:bg-red-400"
          >
            Salir
            <ArrowLeftStartOnRectangleIcon className="rotate-180 w-6 h-6"></ArrowLeftStartOnRectangleIcon>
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