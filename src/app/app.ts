import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastComponent],
  template: `
    <header class="top">
      <div class="inner">
        <a routerLink="/" class="brand"><span class="mark"></span>BankAccount</a>
        <nav>
          <a routerLink="/accounts" routerLinkActive="on">Comptes</a>
          <a routerLink="/transfer" routerLinkActive="on">Transfert</a>
        </nav>
      </div>
    </header>
    <main><router-outlet /></main>
    <app-toasts />
  `,
  styles: `
    .top { border-bottom: 1px solid var(--line); background: rgb(250 250 249 / 0.85); backdrop-filter: blur(8px); position: sticky; top: 0; z-index: 10; }
    .inner { max-width: 880px; margin: 0 auto; padding: 0 24px; height: 60px; display: flex; align-items: center; justify-content: space-between; }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 600; letter-spacing: -0.01em; }
    .mark { width: 14px; height: 14px; border-radius: 4px; background: var(--ink); }
    nav { display: flex; gap: 4px; }
    nav a { font-size: 14px; color: var(--muted); padding: 6px 12px; border-radius: 8px; transition: color .12s; }
    nav a:hover { color: var(--ink); }
    nav a.on { color: var(--ink); background: #efefee; }
  `,
})
export class App {}
