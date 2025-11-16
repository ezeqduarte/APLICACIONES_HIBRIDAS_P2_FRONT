import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TrashIcon, PencilIcon } from "@heroicons/react/24/solid";

export default function PostCard({
  post,
  onDelete
}: {
  post: any;
  onDelete: (id: string) => void;
}) {
  const { user } = useAuth();

  const isOwner = user && user.id === post.createdBy._id;

  return (
    <div className="
        bg-zinc-800 
        h-full 
        p-5 
        rounded-lg 
        shadow 
        border 
        border-zinc-700
        flex 
        flex-col
      ">

      <h2 className="text-xl font-semibold text-red-400 mb-2">
        {post.title}
      </h2>

      <p className="text-zinc-300 mb-4 line-clamp-4 flex-grow">
        {post.content}
      </p>

      <div className="text-sm text-zinc-500 mb-3">
        Publicado por{" "}
        <Link
          to={`/users/${post.createdBy._id}`}
          className="text-gray-200 hover:text-white font-medium"
          onClick={(e) => e.stopPropagation()} 
        >
          {post.createdBy.username}.
        </Link>
      </div>

      <div className="flex justify-between items-center">
        <Link to={`/post/${post._id}`}
          className="text-gray-200 hover:text-white font-medium">
          Ver más →
        </Link>
        {isOwner && (
          <div className="flex gap-2">
            <Link
              to={`/post/edit/${post._id}`}
              className="text-yellow-400 hover:text-yellow-300"
            >
              <PencilIcon className="w-6 h-6 rounded-3xl border-yellow-300 border p-1" />
            </Link>

            <button
              onClick={(e) => {
                e.preventDefault(); // evita abrir el link
                onDelete(post._id);
              }}
              className="text-red-500 hover:text-red-400"
            >
              <TrashIcon className="w-6 h-6 rounded-3xl border-red-300 p-1 border" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
