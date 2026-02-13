const API_HOST = window.location.hostname;

export const API_ORIGIN = `http://${API_HOST}:8000`;
export const API_BASE_URL = `${API_ORIGIN}/api`;

export function resolveMediaUrl(path: string | null): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_ORIGIN}${path}`;
}
