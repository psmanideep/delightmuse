import { Component } from '@angular/core';
import { OrderBannerComponent } from './order-banner.component';

const PATH = 'assets/images/occassions/';

const OCCASIONS = [
  { title: 'Birthdays', tagline: 'Make a wish', image: 'birthday_occassion.jpg', alt: 'Birthday cake', item: 'Birthday Chocolate gift' },
  { title: 'Weddings', tagline: 'Sweet beginnings', image: 'wedding_occassion.jpg', alt: 'Wedding celebration', item: 'Weddings chocolate gift' },
  { title: 'Anniversaries', tagline: 'Made with love', image: 'anniversary_occassion.jpg', alt: 'Romantic flowers', item: 'Anniversaries chocolate gift' },
  { title: 'Return Gifts', tagline: 'Little big moments', image: 'returngift_occassion.jpg', alt: 'Gift boxes', item: 'Return Gifts chocolate gift' },
];

@Component({
  selector: 'app-occasions',
  imports: [OrderBannerComponent],
  template: `
    <section class="section occasion" id="occasions">
      <div class="section-head">
        <div class="eyebrow">Celebrate beautifully</div>
        <h2>Gifts for every occasion</h2>
        <p>Whatever the moment, there's a little chocolate magic waiting to make it special.</p>
      </div>
      <div class="occasion-grid">
        @for (o of occasions; track o.title) {
          <div class="wa-wrap">
            <div class="occasion-card">
              <img [src]="path + o.image" [alt]="o.alt">
              <div class="occasion-label">
                <small>{{ o.tagline }}</small>
                <h3>{{ o.title }}</h3>
              </div>
            </div>
            <app-order-banner [item]="o.item" />
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .wa-wrap { position: relative; }
    .occasion-card { display: block; height: 100%; }
  `,
})
export class OccasionsComponent {
  readonly path = PATH;
  readonly occasions = OCCASIONS;
}