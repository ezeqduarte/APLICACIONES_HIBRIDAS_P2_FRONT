const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-6 mt-10 text-center text-sm">
      <p>Proyecto académico para la facultad</p>
      <p>
        Desarrollado por <span className="text-zinc-200 font-semibold">Ezequiel Duarte</span>
      </p>
      <p className="mt-2">© {year} Todos los derechos reservados</p>
    </footer>
  );
}