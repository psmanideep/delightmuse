import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-scroll-top',
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <button type="button" [class.show]="visible()" (click)="toTop()" aria-label="Scroll to top">↑</button>
  `,
  styles: `
    button { position: fixed; right: 1.25rem; bottom: 1.25rem; z-index: 100; width: 48px; height: 48px;
      border: 0; border-radius: 50%; background: #3b2016; color: #fff; font-size: 1.4rem; cursor: pointer;
      opacity: 0; visibility: hidden; transform: translateY(12px); transition: .3s; }
    button.show { opacity: 1; visibility: visible; transform: none; }
    button:hover { background: #b9955b; }
  `,
})
export class ScrollTopComponent {
  readonly visible = signal(false);

  onScroll(): void {
    this.visible.set(window.scrollY > 500);
  }

  toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}