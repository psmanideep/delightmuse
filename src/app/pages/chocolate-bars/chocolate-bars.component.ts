import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../shared/whatsapp.component';

// ─── Constants (sample options: confirm with the business)
const IMG = 'https://images.unsplash.com/photo-';
const Q = '?auto=format&fit=crop&w=800&q=80';

const TYPES = [
  { name: 'Munafa Bars', about: 'Filled bars with a generous centre.', image: IMG + '1606313564200-e75d5e30476c' + Q,
    fillings: [{ name: 'Pistachio', color: '#9bb04a' }, { name: 'Hazelnut', color: '#c08a4e' }, { name: 'Caramel', color: '#e0a030' }] },
  { name: 'Classic Bars', about: 'Simple, smooth bars with your choice of topping.', image: IMG + '1511381939415-e44015466834' + Q,
    fillings: [{ name: 'Plain', color: 'transparent' }, { name: 'Almond', color: '#d9a86c' }, { name: 'Raspberry', color: '#c0325a' }] },
];
const BASES = [
  { name: 'Dark', color: '#3b2016' },
  { name: 'Milk', color: '#8a5a36' },
  { name: 'White', color: '#efdfbb' },
];
const SHAPES = [
  { name: 'Classic slab', cols: 3, rows: 5 },
  { name: 'Square', cols: 4, rows: 4 },
  { name: 'Slim stick', cols: 1, rows: 6 },
];

@Component({
  selector: 'app-chocolate-bars',
  imports: [RouterLink],
  templateUrl: './chocolate-bars.component.html',
  styleUrls: ['../signature-box/signature-box.component.css', './chocolate-bars.component.css'],
})
export class ChocolateBarsComponent {
  readonly types = TYPES;
  readonly bases = BASES;
  readonly shapes = SHAPES;

  // ─── State
  readonly type = signal(TYPES.find(t => t.name === history.state.type) || TYPES[0]);
  readonly base = signal(BASES[0]);
  readonly filling = signal(TYPES[0].fillings[0]);
  readonly shape = signal(SHAPES[0]);
  readonly quantity = signal(1);
  readonly note = signal('');
  readonly logoMissing = signal(false);

  // ─── Derived
  readonly squares = computed(() => Array.from({ length: this.shape().cols * this.shape().rows }));
  readonly enquiryUrl = computed(() => {
    const lines = [
      'Hi Delight Muse, I would like to enquire about chocolate bars.',
      `Bar: ${this.type().name}`,
      `Chocolate: ${this.base().name}`,
      `Filling / topping: ${this.filling().name}`,
      `Shape: ${this.shape().name}`,
      `Quantity: ${this.quantity()}`,
    ];
    if (this.note().trim()) lines.push(`Message: ${this.note().trim()}`);
    return whatsappUrl(lines.join('\n'));
  });

  // ─── Actions
  setType(type: (typeof TYPES)[number]): void {
    this.type.set(type);
    this.filling.set(type.fillings[0]);
  }

  step(by: number): void {
    this.quantity.update(q => Math.max(1, q + by));
  }
}
