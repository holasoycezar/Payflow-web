const TOKEN_KEY = "payflow_token";
const EXPIRY_KEY = "payflow_token_expiry";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  const expiry = localStorage.getItem(EXPIRY_KEY);
  if (expiry && Date.now() > parseInt(expiry)) {
    clearToken();
    return null;
  }
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string, expiresInMs: number): void {
  if (typeof window === "undefined") return;
  const expiry = Date.now() + expiresInMs;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(EXPIRY_KEY, expiry.toString());
  document.cookie = `${TOKEN_KEY}=${token}; path=/; max-age=${Math.floor(expiresInMs / 1000)}`;
}

export function clearToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EXPIRY_KEY);
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}
