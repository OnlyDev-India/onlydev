import axios from "axios";
import { env } from "../env";

const baseURL = env.NEXT_PUBLIC_API_URL.replace(/\/$/, "");

/**
 * Axios instance: base URL, credentials (cookies), JSON.
 */
export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Full URL for a path (e.g. /api/health -> http://localhost:3001/api/health).
 */
export function apiUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${baseURL}${p}`;
}

export async function get<T>(path: string): Promise<T> {
  const { data } = await api.get<T>(path);
  return data;
}

export async function post<T>(path: string, body: object): Promise<T> {
  const { data } = await api.post<T>(path, body);
  return data;
}

export async function patch<T>(path: string, body: object): Promise<T> {
  const { data } = await api.patch<T>(path, body);
  return data;
}

export async function del(path: string): Promise<void> {
  await api.delete(path);
}
