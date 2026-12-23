import { Component } from '@angular/core';

const ITEMS = [
  { icon: '🍫', title: 'Thoughtfully made', text: 'Crafted with care' },
  { icon: '✍️', title: 'Made personal', text: 'Your story, in chocolate' },
  { icon: '🎁', title: 'Gift-ready', text: 'Beautifully presented' },
  { icon: '🚚', title: 'Pan-India delivery', text: 'Love, delivered' },
];

@Component({
  selector: 'app-trust',
  template: `
    <ul aria-label="Why choose Delight Muse">
      @for (item of items; track item.title) {
        <li [style.animation-delay.ms]="$index * 120">
          <span class="icon" aria-hidden="true">{{ item.icon }}</span>
          <div>
            <strong>{{ item.title }}</strong>
            <small>{{ item.text }}</small>
          </div>
        </li>
      }
    </ul>
  `,
  styles: `
    :host { display: block; padding: 2rem 5vw; background: #f5ebdc; }
    ul { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; list-style: none; margin: 0; padding: 0; }
    li { display: flex; align-items: center; gap: 1rem; padding: 1.25rem; background: #fff; border-radius: 16px;
      border: 1px solid #ecdcc4; animation: rise .6s ease backwards; transition: translate .3s, box-shadow .3s; }
    li:hover { translate: 0 -5px; box-shadow: 0 12px 24px rgba(59, 32, 22, .14); }
    .icon { display: grid; place-items: center; flex: 0 0 56px; height: 56px; border-radius: 50%; font-size: 1.6rem;
      background: #f3e2c7; transition: transform .3s; }
    li:hover .icon { transform: rotate(-10deg) scale(1.1); }
    strong { display: block; font-family: 'Playfair Display', serif; font-size: 1.05rem; color: #3b2016; }
    small { color: #7a5a48; font-size: .9rem; }
    @keyframes rise { from { opacity: 0; transform: translateY(20px); } }
    @media (max-width: 1000px) { ul { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 560px) { li { flex-direction: column; text-align: center; gap: .5rem; padding: 1rem .5rem; } }
    @media (prefers-reduced-motion: reduce) { li, .icon { animation: none; transition: none; } }
  `,
})
export class TrustComponent {
  readonly items = ITEMS;
}