"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { login as apiLogin, register as apiRegister } from "@/lib/api/auth";
import { setToken, clearToken, isAuthenticated } from "@/lib/auth";
import { ApiError } from "@/lib/types";

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function login(email: string, password: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await apiLogin(email, password);
      setToken(res.accessToken, res.expiresIn);
      router.push("/dashboard");
    } catch (e) {
      setError(e instanceof ApiError ? e.detail : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function register(name: string, email: string, password: string) {
    setLoading(true);
    setError(null);
    try {
      await apiRegister(name, email, password);
      const res = await apiLogin(email, password);
      setToken(res.accessToken, res.expiresIn);
      router.push("/dashboard");
    } catch (e) {
      setError(e instanceof ApiError ? e.detail : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    clearToken();
    router.push("/login");
  }

  return { login, register, logout, loading, error, isAuthenticated: isAuthenticated() };
}
