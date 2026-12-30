import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../shared/whatsapp.component';
import { FLAVOURS, BOX_SHAPES as SHAPES } from '../../data/products.data';

// ─── Constants
type Mode = 'mixed' | 'same' | 'different';
type Group = 'flavours' | 'shapes';


@Component({
  selector: 'app-signature-box',
  imports: [RouterLink],
  templateUrl: './signature-box.component.html',
  styleUrls: ['../../shared/builder.css'],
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
  readonly quantity = signal<number>(history.state?.piece ?? 6);
  readonly mode = signal<Mode>('mixed');
  readonly selectedFlavours = signal(['Dark Chocolate', 'Milk Chocolate']);
  readonly selectedShapes = signal(['Heart', 'Round']);
  readonly note = signal('');
  readonly logoMissing = signal(false);

  // ─── Derived
  readonly columns = computed(() => (this.quantity() === 4 ? 2 : this.quantity() === 12 ? 4 : 3));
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

  readonly breakdown = computed(() => {
    const count = new Map<string, number>();
    for (const p of this.pieces()) count.set(p.flavour, (count.get(p.flavour) ?? 0) + 1);
    return [...count].map(([name, n]) => `${n} × ${name}`).join(' · ');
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


