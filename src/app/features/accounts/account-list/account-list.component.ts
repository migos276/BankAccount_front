import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Account } from '../../../core/models/bank.models';
import { BankApiService, errorMessage } from '../../../core/services/bank-api.service';
import { ToastService } from '../../../core/services/toast.service';
import { FcfaPipe } from '../../../shared/pipes/fcfa.pipe';

@Component({
  selector: 'app-account-list',
  imports: [FormsModule, RouterLink, FcfaPipe],
  templateUrl: './account-list.component.html',
  styleUrl: './account-list.component.css',
})
export class AccountListComponent implements OnInit {
  private readonly api = inject(BankApiService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly accounts = signal<Account[]>([]);
  readonly loading = signal(true);
  readonly loadError = signal<string | null>(null);
  readonly showForm = signal(false);
  readonly saving = signal(false);
  readonly formError = signal<string | null>(null);

  readonly total = computed(() => this.accounts().reduce((s, a) => s + Number(a.balance), 0));

  holder = '';
  initialBalance: number | null = 0;

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.api.listAccounts().subscribe({
      next: (list) => {
        this.accounts.set(list);
        this.loadError.set(null);
        this.loading.set(false);
      },
      error: (e) => {
        this.loadError.set(errorMessage(e));
        this.loading.set(false);
      },
    });
  }

  toggleForm() {
    this.showForm.update((v) => !v);
    this.formError.set(null);
  }

  create() {
    this.saving.set(true);
    this.formError.set(null);
    this.api.createAccount(this.holder, this.initialBalance ?? 0).subscribe({
      next: (acc) => {
        this.saving.set(false);
        this.toast.success(`Compte ${acc.number} créé.`);
        this.holder = '';
        this.initialBalance = 0;
        this.showForm.set(false);
        this.router.navigate(['/accounts', acc.id]);
      },
      error: (e) => {
        this.saving.set(false);
        this.formError.set(errorMessage(e));
      },
    });
  }

  initials(name: string): string {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join('');
  }
}
