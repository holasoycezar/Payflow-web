export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AccountResponse {
  id: string;
  accountNumber: string;
  balance: string;
  createdAt: string;
}

export interface BalanceResponse {
  balance: string;
}

export interface TransactionResponse {
  id: string;
  sourceAccountId: string;
  destinationAccountId: string;
  amount: string;
  status: "PENDING" | "PROCESSED" | "FAILED";
  idempotencyKey: string;
  description: string | null;
  createdAt: string;
  processedAt: string | null;
}

export interface TransferRequest {
  sourceAccountId: string;
  destinationAccountId: string;
  amount: string;
  description?: string;
  idempotencyKey?: string;
}

export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

export interface ProblemDetail {
  type: string;
  title?: string;
  status: number;
  detail: string;
  timestamp: string;
  errors?: Record<string, string>;
}

export class ApiError extends Error {
  status: number;
  detail: string;
  fieldErrors?: Record<string, string>;

  constructor(problem: ProblemDetail) {
    super(problem.detail);
    this.status = problem.status;
    this.detail = problem.detail;
    this.fieldErrors = problem.errors;
  }
}
