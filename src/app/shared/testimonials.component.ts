import { Component, ElementRef, OnDestroy, OnInit, isDevMode, signal, viewChild } from '@angular/core';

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

// ─── Test data (development only, never in production builds)
const SAMPLES = [
  'A short one to check the card layout.',
  'A medium-length entry to check how two or three lines of text wrap inside the card.',
  'A long entry to check the Read more button. '.repeat(7),
  'Another short one.',
];
const TEST_PLACE: Place = {
  rating: 4.6,
  userRatingCount: 20,
  reviews: Array.from({ length: 20 }, (_, i) => ({
    rating: i % 5 === 3 ? 4 : i % 7 === 6 ? 3 : 5,
    text: { text: `Test review ${i + 1}. ${SAMPLES[i % SAMPLES.length]}` },
    relativePublishTimeDescription: 'test date',
    authorAttribution: { displayName: `Test Reviewer ${i + 1}` },
  })),
};

const DELAY = 4000;

@Component({
  selector: 'app-testimonials',
  host: {
    '(mouseenter)': 'paused = false', '(mouseleave)': 'paused = false',
    '(focusin)': 'paused = true', '(focusout)': 'paused = false',
    '(touchstart)': 'paused = true', '(touchend)': 'paused = false',
  },
  // ─── Template
  template: `
    <section class="section">
      <h2>Kind words, sweet memories</h2>
      @if (isTest()) {
        <p class="flag">TEST DATA: these are not real reviews</p>
      }

      @if (place(); as p) {
        <p class="summary"><b>{{ p.rating }}</b> <span class="stars">★★★★★</span> {{ p.userRatingCount }} reviews on <span translate="no">Google Maps</span></p>

        <div class="track" #track (scroll)="onScroll(track)" tabindex="0" aria-label="Customer reviews">
          @for (r of p.reviews; track $index) {
            <article>
              <div class="stars" role="img" [attr.aria-label]="r.rating + ' out of 5'">{{ '★★★★★'.slice(0, r.rating) }}</div>
              <p [class.clamp]="open() !== $index">{{ r.text?.text }}</p>
              @if ((r.text?.text?.length ?? 0) > 150) {
                <button type="button" class="link" (click)="toggle($index)">{{ open() === $index ? 'Show less' : 'Read more' }}</button>
              }
              <header>
                @if (r.authorAttribution.photoUri) {
                  <img [src]="r.authorAttribution.photoUri" alt="" referrerpolicy="no-referrer">
                } @else {
                  <span class="avatar" aria-hidden="true">{{ r.authorAttribution.displayName[0] }}</span>
                }
                <div>
                  @if (r.authorAttribution.uri) {
                    <a [href]="r.authorAttribution.uri" target="_blank" rel="noopener">{{ r.authorAttribution.displayName }}</a>
                  } @else {
                    <b>{{ r.authorAttribution.displayName }}</b>
                  }
                  <small>{{ r.relativePublishTimeDescription }}</small>
                </div>
              </header>
            </article>
          }
        </div>

        <div class="controls">
          <button type="button" class="arrow" (click)="move(track, -1)" aria-label="Previous reviews">‹</button>
          <div class="progress" aria-hidden="true"><span [style.width.%]="progress()"></span></div>
          <button type="button" class="arrow" (click)="move(track, 1)" aria-label="Next reviews">›</button>
        </div>
        @if (p.googleMapsUri) {
          <a class="btn" [href]="p.googleMapsUri" target="_blank" rel="noopener">See all reviews on Google</a>
        }
      } @else {
        <blockquote>“The presentation was beautiful, the chocolates were delicious, and the personal touch made the gift feel truly special.”</blockquote>
        <p>A note from a happy customer</p>
      }
    </section>
  `,
  // ─── Styles
  styles: `
    :host { display: block; text-align: center; background: #fff; }
    .section { padding-top: 2rem; padding-bottom: 2rem; }
    h2 { margin: 0 0 .25rem; }
    .flag { color: #b3261e; font-weight: 700; }
    .summary { margin: 0; }
    .summary b { font-size: 1.3rem; }
    .stars { color: #c8912e; letter-spacing: 2px; }
    .track { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 1.5rem) / 2); gap: 1.5rem; width: 100%; margin: 1rem 0 .75rem;
      overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; text-align: left; }
    article { display: flex; flex-direction: column; align-items: flex-start; scroll-snap-align: start; background: #fff; border: 1px solid #ecdcc4; border-radius: 14px; padding: 1rem 1.25rem; }
    article p { margin: .4rem 0; line-height: 1.5; }
    .clamp { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    header { display: flex; align-items: center; gap: .75rem; margin-top: auto; padding-top: .5rem; }
    header a, header b { display: block; font-weight: 700; }
    img, .avatar { width: 36px; height: 36px; border-radius: 50%; }
    .avatar { display: grid; place-items: center; background: #3b2016; color: #fff; font-weight: 700; }
    button { font: inherit; cursor: pointer; color: #3b2016; }
    .link { border: 0; background: none; padding: 0; text-decoration: underline; }
    .controls { display: flex; justify-content: center; align-items: center; gap: .6rem; margin-bottom: .75rem; }
    .arrow { width: 26px; height: 26px; padding: 0; border-radius: 50%; border: 1px solid #3b2016; background: transparent; font-size: 1rem; line-height: 1; }
    .arrow:hover { background: #3b2016; color: #fff; }
    .progress { width: 100px; height: 3px; border-radius: 4px; background: #e0ceb0; overflow: hidden; }
    .progress span { display: block; height: 100%; background: #3b2016; transition: width .3s; }
    @media (max-width: 760px) { .track { grid-auto-columns: 100%; } }
    @media (prefers-reduced-motion: reduce) { .track { scroll-behavior: auto; } }
  `,
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  private readonly track = viewChild<ElementRef<HTMLElement>>('track');

  // ─── State
  readonly place = signal<Place | null>(null);
  readonly isTest = signal(false);
  readonly progress = signal(10);
  readonly open = signal(-1);
  paused = false;

  // ─── Autoplay
  private readonly timer = setInterval(() => {
    const el = this.track()?.nativeElement;
    if (el && !this.paused && this.open() < 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.move(el, 1);
  }, DELAY);

  // ─── Data
  async ngOnInit(): Promise<void> {
    if (!API_KEY || !PLACE_ID) {
      if (isDevMode()) {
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

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  // ─── Actions
  move(el: HTMLElement, direction: number): void {
    const max = el.scrollWidth - el.clientWidth;
    if (direction > 0 && el.scrollLeft >= max - 5) el.scrollTo({ left: 0 });
    else if (direction < 0 && el.scrollLeft <= 5) el.scrollTo({ left: max });
    else el.scrollBy({ left: direction * (el.clientWidth + 24) });
  }

  onScroll(el: HTMLElement): void {
    this.progress.set(((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100);
  }

  toggle(i: number): void {
    this.open.update(v => (v === i ? -1 : i));
  }
}