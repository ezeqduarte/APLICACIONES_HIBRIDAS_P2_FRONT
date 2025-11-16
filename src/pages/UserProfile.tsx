import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserPublicRequest } from "../services/user";
import { getPostsByUserRequest } from "../services/posts";
import PostCard from "../components/PostCard";

export default function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const dataUser = await getUserPublicRequest(id!);
      const userPosts = await getPostsByUserRequest(id!);

      setUser(dataUser);
      setPosts(userPosts);
    }
    load();
  }, [id]);

  if (!user) return <p className="text-zinc-300 p-10">Cargando...</p>;

  const lastThree = posts.slice(0, 3); // últimos 3 posts

  return (
    <div className="bg-zinc-900 text-zinc-100 p-10">
      <div className="mx-auto bg-zinc-950 p-6 rounded border border-zinc-700">
        <h1 className="text-3xl font-bold text-red-400 mb-4">
          Perfil de {user.username}
        </h1>
        <p className="text-zinc-300 mb-2">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="text-zinc-300 mb-6">
          <strong>Posts totales:</strong> {posts.length}
        </p>
        <h2 className="text-xl font-semibold text-red-400 mb-4">
          Últimos posts de {user.username}
        </h2>
        {lastThree.length === 0 ? (
          <p className="text-zinc-400">Este usuario aún no publicó nada.</p>
        ) : (
          <div
            className="
              grid grid-cols-1 
              sm:grid-cols-2 
              md:grid-cols-3 
              gap-6
            "
          >
            {lastThree.map((post) => (
              <PostCard key={post._id} post={post} onDelete={() => {}} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
