import { Component, OnInit, isDevMode, signal } from '@angular/core';

// ─── Config (restrict this key to your domain and to Places API (New))
const API_KEY = '';
const PLACE_ID = '';

// ─── Types
interface Review {
  rating: number;
  text?: { text: string };
  relativePublishTimeDescription: string;
  authorAttribution: { displayName: string; uri?: string; photoUri?: string };
}
interface Place {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Review[];
}

// ─── Test data (shown only in development, never in production builds)
const TEST_PLACE: Place = {
  rating: 4.7,
  userRatingCount: 3,
  reviews: [
    [5, 'Test review: a short one to check the card layout.'],
    [5, 'Test review: a longer one to check wrapping. '.repeat(6)],
    [4, 'Test review: a four-star rating.'],
  ].map(([rating, text], i) => ({
    rating: rating as number,
    text: { text: text as string },
    relativePublishTimeDescription: 'test date',
    authorAttribution: { displayName: `Test Reviewer ${i + 1}` },
  })),
};

@Component({
  selector: 'app-testimonials',
  template: `
    <section class="section">
      <h2>Kind words, sweet memories</h2>

      @if (isTest()) {
        <p><strong>TEST DATA: these are not real reviews</strong></p>
      }

      @if (place(); as p) {
        <p class="summary"><b>{{ p.rating }}</b> <span class="stars">★</span> from {{ p.userRatingCount }} reviews on <span translate="no">Google Maps</span></p>
        <div class="cards">
          @for (r of p.reviews; track $index) {
            <article>
              <header>
                @if (r.authorAttribution.photoUri) {
                  <img [src]="r.authorAttribution.photoUri" alt="" referrerpolicy="no-referrer">
                }
                <div>
                  <a [href]="r.authorAttribution.uri" target="_blank" rel="noopener">{{ r.authorAttribution.displayName }}</a>
                  <small>{{ r.relativePublishTimeDescription }}</small>
                </div>
              </header>
              <div class="stars" [attr.aria-label]="r.rating + ' out of 5'">{{ '★★★★★'.slice(0, r.rating) }}</div>
              <p>{{ r.text?.text }}</p>
            </article>
          }
        </div>
        <a class="btn" [href]="p.googleMapsUri" target="_blank" rel="noopener">See all reviews on Google</a>
      } @else {
        <blockquote>“The presentation was beautiful, the chocolates were delicious, and the personal touch made the gift feel truly special.”</blockquote>
        <p>A note from a happy customer</p>
      }
    </section>
  `,
  styles: `
    :host { display: block; text-align: center; }
    .summary b { font-size: 2rem; }
    .stars { color: #c8912e; letter-spacing: 2px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin: 2rem 0; text-align: left; }
    article { background: #fff; border-radius: 16px; padding: 1.5rem; border-top: 4px solid #b98a45; }
    header { display: flex; align-items: center; gap: .75rem; margin-bottom: .75rem; }
    img { width: 48px; height: 48px; border-radius: 50%; }
    header a { display: block; font-weight: 700; }
    article p { display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; }
    blockquote { font: 1.5rem 'Playfair Display', serif; max-width: 40ch; margin: 1rem auto; }
  `,
})
export class TestimonialsComponent implements OnInit {
  readonly place = signal<Place | null>(null);

  readonly isTest = signal(false);

  async ngOnInit(): Promise<void> {
    if (!API_KEY || !PLACE_ID) {
      if (isDevMode() || !API_KEY || !PLACE_ID) {
        this.isTest.set(true);
        this.place.set(TEST_PLACE);
      }
      return;
    }
    try {
      const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
        headers: { 'X-Goog-Api-Key': API_KEY, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' },
      });
      if (!res.ok) throw new Error(`Places API ${res.status}`);
      const data: Place = await res.json();
      if (data.reviews?.length) this.place.set(data);
    } catch (error) {
      console.error(error); // the fallback quote stays on screen
    }
  }
}