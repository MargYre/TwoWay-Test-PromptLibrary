const API_BASE = 'http://localhost:3000';

function getToken(): string | null {
  if (typeof localStorage === 'undefined') return null;
  return localStorage.getItem('jwt');
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers ?? {}),
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Request failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export async function login(email: string, password: string) {
  const data = await apiFetch<{ access_token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('jwt', data.access_token);
  }

  return data;
}

export async function register(email: string, password: string, name?: string) {
  return apiFetch<{ access_token: string }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

export async function fetchPrompts(params?: { search?: string }) {
  const query = params?.search ? `?search=${encodeURIComponent(params.search)}` : '';
  return apiFetch<Array<{ id: string; title: string; body: string; tags: string[] }>>(
    `/prompts${query}`,
  );
}

