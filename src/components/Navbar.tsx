import { Link } from "react-router-dom";

const isLogged = false;

export default function Navbar() {
  return (
    <nav className="bg-zinc-900 text-zinc-100 px-6 py-4 shadow">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          Blogui<span className="text-red-500">Gamer</span>
        </Link>

        {/* Botón */}
        {isLogged ? (
          <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-medium transition">
            Cerrar sesión
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-medium transition"
          >
            Iniciar sesión
          </Link>
        )}

      </div>
    </nav>
  );
}
