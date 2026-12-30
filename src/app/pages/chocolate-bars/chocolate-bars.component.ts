import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../shared/whatsapp.component';
import { BAR_TYPES as TYPES, BAR_SHAPES as SHAPES } from '../../data/products.data';

@Component({
  selector: 'app-chocolate-bars',
  imports: [RouterLink],
  templateUrl: './chocolate-bars.component.html',
  styleUrls: ['../../shared/builder.css'],
})
export class ChocolateBarsComponent {
  readonly types = TYPES;
  readonly shapes = SHAPES;

  // ─── State
  private readonly initial = TYPES.find(t => t.name === history.state?.type) ?? TYPES[0];
  readonly type = signal(this.initial);
  readonly base = signal(this.initial.bases[0]);
  readonly filling = signal(this.initial.fillings[0]);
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
    this.base.set(type.bases[0]);
  }

  step(by: number): void {
    this.quantity.update(q => Math.max(1, q + by));
  }
}
