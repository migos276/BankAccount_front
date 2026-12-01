import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'accounts' },
  {
    path: 'accounts',
    title: 'Comptes · BankAccount',
    loadComponent: () =>
      import('./features/accounts/account-list/account-list.component').then((m) => m.AccountListComponent),
  },
  {
    path: 'accounts/:id',
    title: 'Compte · BankAccount',
    loadComponent: () =>
      import('./features/accounts/account-detail/account-detail.component').then(
        (m) => m.AccountDetailComponent,
      ),
  },
  {
    path: 'transfer',
    title: 'Transfert · BankAccount',
    loadComponent: () =>
      import('./features/transfer/transfer.component').then((m) => m.TransferComponent),
  },
  { path: '**', redirectTo: 'accounts' },
];
