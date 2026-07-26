const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getHealth: () => request('/health'),
  getProjects: () => request('/projects'),
  getSkills: () => request('/skills'),
  sendMessage: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
};
