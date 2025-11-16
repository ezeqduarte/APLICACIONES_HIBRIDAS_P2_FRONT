export async function getCommentsRequest(postId: string) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/comments/${postId}`);
  return res.json();
}

export async function createCommentRequest(
  postId: string,
  content: string,
  token: string
) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ postId, content }),
  });

  return res.json();
}

export async function deleteCommentRequest(id: string, token: string) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/comments/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}

export async function getUserCommentCountRequest(id: string) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/comments/user/${id}/count`);
  return res.json();
}