import { Component, inject } from '@angular/core';

import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toasts',
  template: `
    <div class="toasts" aria-live="polite">
      @for (t of toast.toasts(); track t.id) {
        <button class="toast" [class.error]="t.kind === 'error'" (click)="toast.dismiss(t.id)">
          <span class="dot"></span>{{ t.text }}
        </button>
      }
    </div>
  `,
  styles: `
    .toasts { position: fixed; bottom: 24px; right: 24px; display: flex; flex-direction: column; gap: 8px; z-index: 50; }
    .toast {
      display: flex; align-items: center; gap: 10px; text-align: left;
      background: var(--ink); color: #fff; border: 0; border-radius: 10px;
      padding: 12px 16px; font: inherit; font-size: 14px; cursor: pointer;
      box-shadow: 0 8px 24px rgb(0 0 0 / 0.12); animation: in .18s ease-out; max-width: 360px;
    }
    .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--positive); flex: none; }
    .toast.error .dot { background: var(--negative); }
    @keyframes in { from { opacity: 0; transform: translateY(6px); } }
  `,
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);
}
