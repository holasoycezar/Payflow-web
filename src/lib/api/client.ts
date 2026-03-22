import { ApiError, ProblemDetail } from "@/lib/types";
import { getToken, clearToken } from "@/lib/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

type RequestOptions = {
  method?: string;
  body?: unknown;
  auth?: boolean;
};

export async function apiRequest<T>(
  path: string,
  { method = "GET", body, auth = true }: RequestOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const token = getToken();
    if (!token) {
      if (typeof window !== "undefined") window.location.href = "/login";
      throw new Error("Not authenticated");
    }
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401) {
    clearToken();
    if (typeof window !== "undefined") window.location.href = "/login";
    throw new ApiError({ type: "unauthorized", status: 401, detail: "Session expired. Please log in again.", timestamp: new Date().toISOString() });
  }

  if (!res.ok) {
    let problem: ProblemDetail;
    try {
      problem = await res.json();
    } catch {
      problem = { type: "unknown", status: res.status, detail: res.statusText, timestamp: new Date().toISOString() };
    }
    throw new ApiError(problem);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}
