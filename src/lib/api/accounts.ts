import { apiRequest } from "./client";
import { AccountResponse, BalanceResponse } from "@/lib/types";

export function createAccount(initialBalance: number): Promise<AccountResponse> {
  return apiRequest<AccountResponse>("/api/accounts", {
    method: "POST",
    body: { initialBalance },
  });
}

export function listAccounts(): Promise<AccountResponse[]> {
  return apiRequest<AccountResponse[]>("/api/accounts");
}

export function getAccount(id: string): Promise<AccountResponse> {
  return apiRequest<AccountResponse>(`/api/accounts/${id}`);
}

export function getBalance(id: string): Promise<BalanceResponse> {
  return apiRequest<BalanceResponse>(`/api/accounts/${id}/balance`);
}
