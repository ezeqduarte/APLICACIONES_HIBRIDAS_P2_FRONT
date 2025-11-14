import { Link } from "react-router-dom";

export default function FloatButton({ label = "Home", to = "/" }) {
  return (
    <Link
      to={to}
      className="
        fixed
        top-4
        right-4
        bg-zinc-800
        text-zinc-100
        px-4
        py-2
        rounded-md
        shadow-lg
        border
        border-zinc-700
        hover:border-red-400
        hover:text-red-400
        transition
        font-medium
        z-50
      "
    >
      {label}
    </Link>
  );
}
