const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
      signal: options.signal || AbortSignal.timeout(10000),
    });
  } catch {
    throw new Error('Cannot connect to the server. Make sure Express is running on port 4000 and try again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || 'Something went wrong. Please try again.');
  if (data === null) throw new Error('Unexpected server response.');
  return data;
}
