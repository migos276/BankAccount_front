import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  Account,
  ApiError,
  OperationResult,
  Transaction,
  TransferResult,
} from '../models/bank.models';

/** Accès HTTP à l'API BankAccount. Aucune règle métier côté client. */
@Injectable({ providedIn: 'root' })
export class BankApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  listAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(`${this.base}/accounts/`);
  }

  getAccount(id: number): Observable<Account> {
    return this.http.get<Account>(`${this.base}/accounts/${id}/`);
  }

  createAccount(holder: string, initialBalance: string | number): Observable<Account> {
    return this.http.post<Account>(`${this.base}/accounts/`, {
      holder,
      initial_balance: String(initialBalance ?? '0'),
    });
  }

  deposit(id: number, amount: string | number): Observable<OperationResult> {
    return this.http.post<OperationResult>(`${this.base}/accounts/${id}/deposit/`, {
      amount: String(amount ?? ''),
    });
  }

  withdraw(id: number, amount: string | number): Observable<OperationResult> {
    return this.http.post<OperationResult>(`${this.base}/accounts/${id}/withdraw/`, {
      amount: String(amount ?? ''),
    });
  }

  history(id: number, order: 'asc' | 'desc' = 'desc'): Observable<Transaction[]> {
    const params = new HttpParams().set('order', order);
    return this.http.get<Transaction[]>(`${this.base}/accounts/${id}/transactions/`, { params });
  }

  recentTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.base}/transactions/`);
  }

  transfer(source: number, destination: number, amount: string | number): Observable<TransferResult> {
    return this.http.post<TransferResult>(`${this.base}/transfers/`, {
      source: String(source ?? ''),
      destination: String(destination ?? ''),
      amount: String(amount ?? ''),
    });
  }
}

/** Extrait un message lisible d'une erreur HTTP (EF-10). */
export function errorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    const apiErr = (err.error as { error?: ApiError } | null)?.error;
    if (apiErr?.message) return apiErr.message;
    if (err.status === 0) return 'Serveur injoignable. Le backend est-il démarré ?';
  }
  return 'Une erreur inattendue est survenue.';
}
