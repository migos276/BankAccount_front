import { DatePipe } from '@angular/common';
import { Component, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Account, Transaction } from '../../../core/models/bank.models';
import { BankApiService, errorMessage } from '../../../core/services/bank-api.service';
import { ToastService } from '../../../core/services/toast.service';
import { FcfaPipe } from '../../../shared/pipes/fcfa.pipe';

type Operation = 'deposit' | 'withdraw';

@Component({
  selector: 'app-account-detail',
  imports: [FormsModule, RouterLink, FcfaPipe, DatePipe],
  templateUrl: './account-detail.component.html',
  styleUrl: './account-detail.component.css',
})
export class AccountDetailComponent {
  private readonly api = inject(BankApiService);
  private readonly toast = inject(ToastService);

  /** Paramètre de route :id (withComponentInputBinding). */
  readonly id = input.required<string>();

  readonly account = signal<Account | null>(null);
  readonly history = signal<Transaction[]>([]);
  readonly notFound = signal<string | null>(null);
  readonly order = signal<'asc' | 'desc'>('desc');
  readonly operation = signal<Operation>('deposit');
  readonly busy = signal(false);
  readonly formError = signal<string | null>(null);

  amount: number | null = null;

  constructor() {
    effect(() => {
      const id = Number(this.id());
      this.order(); // dépendance : recharge l'historique quand l'ordre change
      this.load(id);
    });
  }

  private get accountId(): number {
    return Number(this.id());
  }

  load(id = this.accountId) {
    this.api.getAccount(id).subscribe({
      next: (a) => {
        this.account.set(a);
        this.notFound.set(null);
      },
      error: (e) => this.notFound.set(errorMessage(e)),
    });
    this.api.history(id, this.order()).subscribe({
      next: (h) => this.history.set(h),
      error: () => this.history.set([]),
    });
  }

  setOperation(op: Operation) {
    this.operation.set(op);
    this.formError.set(null);
  }

  submit() {
    this.busy.set(true);
    this.formError.set(null);
    const amount = this.amount ?? '';
    const call =
      this.operation() === 'deposit'
        ? this.api.deposit(this.accountId, amount)
        : this.api.withdraw(this.accountId, amount);

    call.subscribe({
      next: (res) => {
        this.busy.set(false);
        this.amount = null;
        this.account.set(res.account);
        this.toast.success(res.message);
        this.load();
      },
      error: (e) => {
        this.busy.set(false);
        const msg = errorMessage(e);
        this.formError.set(msg);
        this.toast.error(msg);
      },
    });
  }

  isCredit(t: Transaction): boolean {
    return t.kind === 'DEPOSIT' || t.kind === 'TRANSFER_IN' || t.kind === 'OPENING';
  }
}
