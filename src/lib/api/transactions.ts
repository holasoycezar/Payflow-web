import { apiRequest } from "./client";
import { TransactionResponse, TransferRequest, Page } from "@/lib/types";

export function transfer(req: TransferRequest): Promise<TransactionResponse> {
  return apiRequest<TransactionResponse>("/api/transactions/transfer", {
    method: "POST",
    body: req,
  });
}

export function listTransactions(params: {
  page?: number;
  size?: number;
  from?: string;
  to?: string;
}): Promise<Page<TransactionResponse>> {
  const query = new URLSearchParams();
  if (params.page !== undefined) query.set("page", String(params.page));
  if (params.size !== undefined) query.set("size", String(params.size));
  if (params.from) query.set("from", params.from);
  if (params.to) query.set("to", params.to);
  return apiRequest<Page<TransactionResponse>>(`/api/transactions?${query}`);
}

export function getTransaction(id: string): Promise<TransactionResponse> {
  return apiRequest<TransactionResponse>(`/api/transactions/${id}`);
}

export function getStatement(accountId: string, page = 0, size = 20): Promise<Page<TransactionResponse>> {
  return apiRequest<Page<TransactionResponse>>(
    `/api/transactions/statement/${accountId}?page=${page}&size=${size}`
  );
}
