const API = `${import.meta.env.VITE_API_URL}/auth`;

interface LoginResponse {
  message: string;
  token?: string;
  user?: {
    id: string;
    username: string;
    email: string;
  };
}

export async function loginRequest(
  email: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  return res.json();
}

export async function registerRequest(
  username: string,
  email: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });

  return res.json();
}