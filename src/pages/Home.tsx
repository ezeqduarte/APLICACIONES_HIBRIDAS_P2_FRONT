import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="text-zinc-100 p-6">
      {user && <h1 className="text-2xl mb-4">Bienvenido {user.username}</h1>}
    </div>
  );
}