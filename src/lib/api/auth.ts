import { apiRequest } from "./client";
import { LoginResponse, UserResponse } from "@/lib/types";

export function login(email: string, password: string): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });
}

export function register(name: string, email: string, password: string): Promise<UserResponse> {
  return apiRequest<UserResponse>("/api/auth/register", {
    method: "POST",
    body: { name, email, password },
    auth: false,
  });
}
