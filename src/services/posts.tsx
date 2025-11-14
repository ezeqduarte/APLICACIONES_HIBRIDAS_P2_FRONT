const API = `${import.meta.env.VITE_API_URL}/posts`;

/**
 * Obtener todos los posts
 */
export async function getPostsRequest() {
  const res = await fetch(API);
  if (!res.ok) throw new Error("Error al obtener posts");
  return res.json();
}

/**
 * Obtener un post por ID
 */
export async function getPostByIdRequest(id: string) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) throw new Error("Error al obtener el post");
  return res.json();
}

/**
 * Crear un post (requiere token)
 */
export async function createPostRequest(
  token: string,
  title: string,
  content: string
) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, content }),
  });

  return res.json();
}
