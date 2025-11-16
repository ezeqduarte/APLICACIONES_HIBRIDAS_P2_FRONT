const API = `${import.meta.env.VITE_API_URL}/user`;

export async function getUserPublicRequest(id: string) {
  const res = await fetch(`${API}/${id}`);
  return res.json();
}

export async function getMyProfileRequest(token: string) {
  const res = await fetch(`${API}/profile/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}

export async function updateMyProfileRequest(
  token: string,
  data: { username?: string; email?: string }
) {
  const res = await fetch(`${API}/profile/me`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  return res.json();
}