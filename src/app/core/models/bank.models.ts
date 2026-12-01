export interface Account {
  id: number;
  number: string;
  holder: string;
  balance: string;
  created_at: string;
}

export interface AccountRef {
  id: number;
  number: string;
  holder: string;
}

export type TransactionKind = 'OPENING' | 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER_OUT' | 'TRANSFER_IN';

export interface Transaction {
  id: number;
  account: AccountRef;
  kind: TransactionKind;
  kind_label: string;
  amount: string;
  balance_after: string;
  counterparty: AccountRef | null;
  reference: string;
  created_at: string;
}

export interface OperationResult {
  message: string;
  transaction: Transaction;
  account: Account;
}

export interface TransferResult {
  message: string;
  reference: string;
  amount: string;
  source: Account;
  destination: Account;
}

export interface ApiError {
  code: string;
  message: string;
}
