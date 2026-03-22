"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listTransactions,
  getTransaction,
  transfer,
  getStatement,
} from "@/lib/api/transactions";
import { TransferRequest } from "@/lib/types";

export function useTransactions(params: { page?: number; size?: number; from?: string; to?: string } = {}) {
  return useQuery({
    queryKey: ["transactions", params],
    queryFn: () => listTransactions(params),
  });
}

export function useTransaction(id: string) {
  return useQuery({ queryKey: ["transaction", id], queryFn: () => getTransaction(id) });
}

export function useStatement(accountId: string, page = 0) {
  return useQuery({
    queryKey: ["statement", accountId, page],
    queryFn: () => getStatement(accountId, page),
  });
}

export function useTransfer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: TransferRequest) => transfer(req),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["accounts"] });
    },
  });
}
