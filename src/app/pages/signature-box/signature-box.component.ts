import { Component, signal, computed, model } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../shared/whatsapp.component';
import { OrderBannerComponent } from '../../shared/order-banner.component';

type Mode = 'mixed' | 'same' | 'different';
type Group = 'flavours' | 'shapes';

const FLAVOURS = [
  { name: 'Dark Chocolate', about: 'Deep, rich cocoa', color: '#3b2016' },
  { name: 'Milk Chocolate', about: 'Smooth and creamy', color: '#8a5a36' },
  { name: 'White Chocolate', about: 'Sweet and buttery', color: '#f1e2c2' },
  { name: 'Hazelnut', about: 'Nutty and mellow', color: '#a8713f' },
  { name: 'Caramel', about: 'Golden and buttery-sweet', color: '#c98a2e' },
  { name: 'Raspberry', about: 'Fruity with a tart edge', color: '#a83250' },
];
const SHAPES = [
  { name: 'Heart', path: 'M50 88 C10 62 4 40 14 24 C24 8 44 12 50 28 C56 12 76 8 86 24 C96 40 90 62 50 88Z' },
  { name: 'Round', path: 'M50 8 A42 42 0 1 1 49.9 8Z' },
  { name: 'Square', path: 'M20 10 H80 Q90 10 90 20 V80 Q90 90 80 90 H20 Q10 90 10 80 V20 Q10 10 20 10Z' },
  { name: 'Diamond', path: 'M50 5 L93 50 L50 95 L7 50Z' },
  { name: 'Dome', path: 'M8 74 C8 14 92 14 92 74 Q92 82 84 82 H16 Q8 82 8 74Z' },
];

@Component({
  selector: 'app-signature-box',
  imports: [RouterLink, OrderBannerComponent],
  templateUrl: './signature-box.component.html',
  styleUrl: './signature-box.component.css',
})
export class SignatureBoxComponent {
  readonly quantities = [4, 6, 9, 12];
  readonly modes: { id: Mode; label: string; hint: string }[] = [
    { id: 'mixed', label: 'Mix it up', hint: 'Several flavours and shapes' },
    { id: 'same', label: 'All alike', hint: 'One flavour, one shape' },
    { id: 'different', label: 'One flavour', hint: 'Different shapes' },
  ];
  readonly flavours = FLAVOURS;
  readonly shapes = SHAPES;

  // ─── State
  readonly quantity = signal(history.state.piece || 6);
  readonly mode = signal<Mode>('mixed');
  readonly selectedFlavours = signal(['Dark Chocolate', 'Milk Chocolate']);
  readonly selectedShapes = signal(['Heart', 'Round']);
  readonly note = signal('');
  readonly logoMissing = signal(false);

  // ─── Derived
  readonly columns = computed(() => (this.quantity() === 4 ? 4 : this.quantity() === 12 ? 4 : 3));
  readonly modeLabel = computed(() => {
    const m = this.modes.find(x => x.id === this.mode())!;
    return `${m.label} (${m.hint.toLowerCase()})`;
  });
  readonly pieces = computed(() => {
    const f = FLAVOURS.filter(x => this.selectedFlavours().includes(x.name));
    const s = SHAPES.filter(x => this.selectedShapes().includes(x.name));
    // shift the flavour each shape cycle so more combinations appear
    return Array.from({ length: this.quantity() }, (_, i) => {
      const flavour = f[(i + Math.floor(i / s.length)) % f.length];
      const shape = s[i % s.length];
      return { flavour: flavour.name, color: flavour.color, shape: shape.name, path: shape.path };
    });
  });
  readonly enquiryUrl = computed(() => {
    const lines = [
      'Hi Delight Muse, I would like to enquire about a Signature Box.',
      `Size: ${this.quantity()} pieces`,
      `Style: ${this.modeLabel()}`,
      `Flavours: ${this.selectedFlavours().join(', ')}`,
      `Shapes: ${this.selectedShapes().join(', ')}`,
    ];
    if (this.note().trim()) lines.push(`Message: ${this.note().trim()}`);
    return whatsappUrl(lines.join('\n'));
  });

  // ─── Actions
  setMode(mode: Mode): void {
    this.mode.set(mode);
    if (mode !== 'mixed') this.selectedFlavours.update(v => v.slice(0, 1));
    if (mode === 'same') this.selectedShapes.update(v => v.slice(0, 1));
  }

  toggle(group: Group, name: string): void {
    const list = group === 'flavours' ? this.selectedFlavours : this.selectedShapes;
    const single = this.mode() === 'same' || (this.mode() === 'different' && group === 'flavours');
    if (single) return list.set([name]);
    list.update(v => {
      if (!v.includes(name)) return [...v, name];
      return v.length > 1 ? v.filter(x => x !== name) : v; // keep at least one
    });
  }
}