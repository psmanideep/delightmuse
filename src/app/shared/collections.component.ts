import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderBannerComponent } from './order-banner.component';
import { PRODUCTS } from '../data/products.data';

const PAGE_SIZE = 8;

@Component({
  selector: 'app-collections',
  imports: [RouterLink, OrderBannerComponent],
  // ─── Template
  template: `
    <section class="section" id="collections">
      <div class="section-head">
        <div class="eyebrow">A little something for everyone</div>
        <h2>Our most-loved creations</h2>
        <p>Discover signature assortments and thoughtful gifts, created to turn ordinary days into delicious memories.</p>
      </div>

      <div class="filters" role="group" aria-label="Filter products">
        @for (c of categories; track c) {
          <button type="button" [class.on]="category() === c" [attr.aria-pressed]="category() === c" (click)="select(c)">{{ c }}</button>
        }
      </div>

      <div class="grid">
        @for (p of visible(); track p.name) {
          <article>
            <div class="media wa-wrap">
              <a [routerLink]="p.link" [state]="p.state" [attr.aria-label]="p.name">
                <img [src]="p.image" [alt]="p.name" loading="lazy">
              </a>
              @if (p.tag) {
                <span class="badge">{{ p.tag }}</span>
              }
              <app-order-banner [item]="p.name" />
            </div>
            <div class="info">
              <h3>{{ p.name }}</h3>
              <p>{{ p.text }}</p>
              <a class="more" [routerLink]="p.link" [state]="p.state">Customise →</a>
            </div>
          </article>
        }
      </div>

      @if (visible().length < filtered().length) {
        <button type="button" class="load" (click)="showMore()">Show more</button>
      }
    </section>
  `,
  // ─── Styles
  styles: `
    :host { display: block; text-align: center; }
    .filters { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem; margin: 1.5rem 0 2rem; }
    button { font: inherit; padding: .55rem 1.2rem; border: 1px solid #3b2016; border-radius: 999px; background: transparent; color: #3b2016; cursor: pointer; transition: .25s; }
    button.on, button:hover { background: #3b2016; color: #fff; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.75rem; text-align: left; }
    article { display: flex; flex-direction: column; background: #fff; border-radius: 18px; overflow: hidden; animation: rise .5s ease backwards; transition: box-shadow .3s, translate .3s; }
    article:hover { translate: 0 -6px; box-shadow: 0 18px 32px rgba(59, 32, 22, .16); }
    .media { position: relative; aspect-ratio: 4 / 5; overflow: hidden; }
    .media img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s; }
    article:hover img { transform: scale(1.07); }
    .badge { position: absolute; top: 12px; left: 12px; padding: .3rem .8rem; border-radius: 999px; background: #fbf6ef; font-size: .75rem; font-weight: 700; }
    .info { display: flex; flex-direction: column; flex: 1; padding: 1.1rem 1.25rem 1.25rem; }
    .info h3 { margin: 0 0 .4rem; }
    .info p { flex: 1; margin: 0 0 .75rem; color: #7a5a48; }
    .more { font-weight: 700; color: #8a5a36; }
    .load { margin-top: 2rem; }
    @keyframes rise { from { opacity: 0; transform: translateY(18px); } }
    @media (prefers-reduced-motion: reduce) { article, .media img { animation: none; transition: none; } }
  `,
})
export class CollectionsComponent {
  readonly categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  // ─── State
  readonly category = signal('All');
  readonly limit = signal(PAGE_SIZE);

  // ─── Derived
  readonly filtered = computed(() => PRODUCTS.filter(p => this.category() === 'All' || p.category === this.category()));
  readonly visible = computed(() => this.filtered().slice(0, this.limit()));

  // ─── Actions
  select(category: string): void {
    this.category.set(category);
    this.limit.set(PAGE_SIZE);
  }

  showMore(): void {
    this.limit.update(n => n + PAGE_SIZE);
  }
}
