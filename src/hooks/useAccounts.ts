"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listAccounts, createAccount, getAccount, getBalance } from "@/lib/api/accounts";

export function useAccounts() {
  return useQuery({ queryKey: ["accounts"], queryFn: listAccounts });
}

export function useAccount(id: string) {
  return useQuery({ queryKey: ["account", id], queryFn: () => getAccount(id) });
}

export function useBalance(id: string) {
  return useQuery({ queryKey: ["balance", id], queryFn: () => getBalance(id) });
}

export function useCreateAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (initialBalance: number) => createAccount(initialBalance),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["accounts"] }),
  });
}
