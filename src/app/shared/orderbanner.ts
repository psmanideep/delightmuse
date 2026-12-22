import { Component, computed, input } from '@angular/core';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { whatsappUrl } from './whatsapp';

const [WIDTH, HEIGHT, , , PATH] = faWhatsapp.icon;

@Component({
  selector: 'app-order-banner',
  host: { '[class.button]': "mode() === 'button'" },
  template: `
    <a [href]="url()" target="_blank" rel="noopener">
      <svg [attr.viewBox]="viewBox" aria-hidden="true"><path [attr.d]="path" /></svg>
      {{ label() }}
    </a>
  `,
  styles: `
    :host { position: absolute; right: 0; bottom: 0; z-index: 2; overflow: hidden; }
    a { display: flex; align-items: center; gap: .5rem; padding: .7rem 1.1rem; border-radius: 16px 0 0 0;
        background: linear-gradient(135deg, #25794a, #14532d); color: #fff; font-weight: 700; font-size: .9rem; white-space: nowrap;
        transform: translateX(100%); transition: transform .45s cubic-bezier(.22, 1, .36, 1); }
    svg { width: 20px; height: 20px; fill: currentColor; }
    :host-context(.wa-wrap:hover) a, :host-context(.wa-wrap:focus-within) a { transform: translateX(0); }
    :host(.button) { position: static; display: inline-block; overflow: visible; }
    :host(.button) a { transform: none; border-radius: 999px; }
    @media (hover: none) { a { transform: none; } }
    @media (prefers-reduced-motion: reduce) { a { transition: none; } }
  `,
})
export class OrderBannerComponent {
  readonly viewBox = `0 0 ${WIDTH} ${HEIGHT}`;
  readonly path = PATH as string;
  readonly mode = input<'hover' | 'button'>('hover');
  readonly label = input('Order on WhatsApp');
  readonly item = input('');
  readonly message = input(''); // full custom text; overrides item
  readonly url = computed(() =>
    whatsappUrl(this.message() || `Hi Delightmuse, I would like to order: ${this.item() || 'chocolates'}.`),
  );
}