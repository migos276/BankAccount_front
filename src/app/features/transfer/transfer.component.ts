import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Account, TransferResult } from '../../core/models/bank.models';
import { BankApiService, errorMessage } from '../../core/services/bank-api.service';
import { ToastService } from '../../core/services/toast.service';
import { FcfaPipe } from '../../shared/pipes/fcfa.pipe';

@Component({
  selector: 'app-transfer',
  imports: [FormsModule, RouterLink, FcfaPipe],
  templateUrl: './transfer.component.html',
  styleUrl: './transfer.component.css',
})
export class TransferComponent implements OnInit {
  private readonly api = inject(BankApiService);
  private readonly toast = inject(ToastService);

  /** ?from=<id> pour pré-sélectionner le compte source. */
  readonly from = input<string>();

  readonly accounts = signal<Account[]>([]);
  readonly busy = signal(false);
  readonly formError = signal<string | null>(null);
  readonly result = signal<TransferResult | null>(null);

  readonly source = signal<number | null>(null);
  readonly destination = signal<number | null>(null);
  amount: number | null = null;

  readonly sourceAccount = computed(() => this.accounts().find((a) => a.id === this.source()) ?? null);

  ngOnInit() {
    const from = Number(this.from());
    if (from) this.source.set(from);
    this.refresh();
  }

  refresh() {
    this.api.listAccounts().subscribe({
      next: (list) => this.accounts.set(list),
      error: (e) => this.formError.set(errorMessage(e)),
    });
  }

  swap() {
    const s = this.source();
    this.source.set(this.destination());
    this.destination.set(s);
  }

  submit() {
    this.busy.set(true);
    this.formError.set(null);
    this.result.set(null);
    this.api.transfer(this.source() as number, this.destination() as number, this.amount ?? '').subscribe({
      next: (res) => {
        this.busy.set(false);
        this.result.set(res);
        this.amount = null;
        this.toast.success(res.message);
        this.refresh();
      },
      error: (e) => {
        this.busy.set(false);
        const msg = errorMessage(e);
        this.formError.set(msg);
        this.toast.error(msg);
        this.refresh();
      },
    });
  }
}
