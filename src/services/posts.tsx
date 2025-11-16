const API = `${import.meta.env.VITE_API_URL}/posts`;

export async function getPostsRequest() {
  try {
    const res = await fetch(API);
    return await res.json();
  } catch (error) {
    console.error("Error al obtener posts:", error);
    throw error;
  }
}

export async function getPostByIdRequest(id: string) {
  try {
    const res = await fetch(`${API}/${id}`);
    return await res.json();
  } catch (error) {
    console.error("Error al obtener post:", error);
    throw error;
  }
}

export async function createPostRequest(
  token: string,
  title: string,
  content: string
) {
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    return await res.json();
  } catch (error) {
    console.error("Error al crear post:", error);
    throw error;
  }
}

export async function updatePostRequest(
  id: string,
  token: string,
  title: string,
  content: string
) {
  try {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    return await res.json();
  } catch (error) {
    console.error("Error al actualizar post:", error);
    throw error;
  }
}

export async function deletePostRequest(id: string, token: string) {
  try {
    const res = await fetch(`${API}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  } catch (error) {
    console.error("Error al eliminar post:", error);
    throw error;
  }
}

export async function getPostsByUserRequest(id: string) {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/posts/user/${id}`);
    return await res.json();
  } catch (error) {
    console.error("Error al cargar posts:", error);
    throw error;
  }
}