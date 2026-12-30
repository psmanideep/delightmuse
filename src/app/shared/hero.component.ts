// // // import { Component, OnDestroy, signal } from '@angular/core';
// // // import { RouterLink } from '@angular/router';

// // // // ─── Slides (add or remove entries here)
// // // const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&q=85`;

// // // const SLIDES = [
// // //     {
// // //         eyebrow: 'The art of thoughtful gifting', title: 'Make every moment', accent: 'sweeter.',
// // //         text: 'Beautifully crafted chocolates, made personal. Give them something worth remembering.',
// // //         image: 'assets/images/slider/carousel1.jpeg', alt: 'Assorted luxury chocolates', cta: 'Discover our collection', link: '/collections'
// // //     },
// // //     {
// // //         eyebrow: 'Made especially for you', title: 'Your box, your', accent: 'way.',
// // //         text: 'Pick 4, 6, 9 or 12 pieces with the flavours and shapes you love.',
// // //         image: 'assets/images/slider/carousel2.jpeg', alt: 'Handcrafted chocolate truffles', cta: 'Build a signature box', link: '/signature-box'
// // //     },
// // //     {
// // //         eyebrow: 'Pure chocolate happiness', title: 'Bars worth', accent: 'sharing.',
// // //         text: 'From Kunafa and dry fruit to dark, milk and white.',
// // //         image: 'assets/images/slider/carousel3.jpeg', alt: 'Chocolate selection', cta: 'Choose your bar', link: '/chocolate-bars'
// // //     },
// // // ];

// // // const DELAY = 6000;

// // // @Component({
// // //     selector: 'app-hero',
// // //     imports: [RouterLink],
// // //     host: {
// // //         '(mouseenter)': 'paused = true', '(mouseleave)': 'paused = false',
// // //         '(focusin)': 'paused = true', '(focusout)': 'paused = false',
// // //         '(touchstart)': 'startX = $event.touches[0].clientX', '(touchend)': 'swipe($event)',
// // //     },
// // //     template: `
// // //     <section aria-roledescription="carousel" aria-label="Delight Muse highlights">
// // //       <div class="stage">
// // //         @for (s of slides; track s.title; let i = $index) {
// // //           <div class="slide" [class.on]="index() === i" [attr.inert]="index() === i ? null : ''">
// // //             <div class="copy">
// // //               <span class="brand">Delightmuse</span>
// // //               <small>{{ s.eyebrow }}</small>
// // //               <h2>{{ s.title }} <em>{{ s.accent }}</em></h2>
// // //               <p>{{ s.text }}</p>
// // //               <a [routerLink]="s.link">{{ s.cta }} ↗</a>
// // //             </div>
// // //             <div class="photo"><img [src]="s.image" [alt]="s.alt"></div>
// // //           </div>
// // //         }
// // //       </div>

// // //       @if (slides.length > 1) {
// // //         <div class="controls">
// // //           <button type="button" (click)="go(index() - 1)" aria-label="Previous slide">‹</button>
// // //           @for (s of slides; track s.title; let i = $index) {
// // //             <button type="button" class="dot" [class.on]="index() === i" (click)="go(i)" [attr.aria-label]="'Slide ' + (i + 1)"></button>
// // //           }
// // //           <button type="button" (click)="go(index() + 1)" aria-label="Next slide">›</button>
// // //         </div>
// // //       }
// // //     </section>
// // //   `,
// // //     styles: `
// // //     :host { display: block; background: radial-gradient(circle at 20% 20%, #6b3f27, #2a160e 70%); color: #fbf6ef; }
// // //     .stage { display: grid; }
// // //     .slide { grid-area: 1 / 1; display: grid; grid-template-columns: 1fr 1fr; min-height: 560px; opacity: 0; visibility: hidden; transition: opacity .8s, visibility .8s; }
// // //     .slide.on { opacity: 1; visibility: visible; }
// // //     .copy { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 3rem 6vw; }
// // //     .brand { font: italic 700 clamp(2rem, 4vw, 3.2rem) 'Playfair Display', serif; color: #d9b27c; }
// // //     small { text-transform: uppercase; letter-spacing: 3px; margin-top: 1rem; }
// // //     h2 { font-size: clamp(2.2rem, 4.5vw, 4rem); margin: .5rem 0; line-height: 1.1; }
// // //     em { color: #d9b27c; }
// // //     p { max-width: 42ch; }
// // //     a { margin-top: 1rem; padding: .85rem 1.5rem; border-radius: 999px; background: #d9b27c; color: #2a160e; font-weight: 700; }
// // //     .photo { position: relative; overflow: hidden; border-radius: 220px 0 0 220px; }
// // //     img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center;
// // //     transform: scale(1.12); transition: transform 6s ease-out; }
// // //     .on img { transform: scale(0.9); }
// // //     .controls { display: flex; justify-content: center; align-items: center; gap: .6rem; padding: 1rem; }
// // //     button { border: 0; background: transparent; color: inherit; font-size: 1.8rem; cursor: pointer; }
// // //     .dot { width: 10px; height: 10px; padding: 0; border-radius: 999px; background: #8a6a52; transition: width .3s; }
// // //     .dot.on { width: 30px; background: #d9b27c; }

// // //     section { position: relative; }
// // //     .controls { position: absolute; left: 50%; bottom: .75rem; translate: -50% 0; z-index: 2; gap: .4rem;
// // //     padding: .3rem .6rem; border-radius: 999px; background: rgba(42, 22, 14, .6); }
// // //     .controls button:not(.dot) { width: 22px; height: 22px; padding: 0; font-size: 1.1rem; line-height: 1;
// // //     opacity: 0; transition: opacity .3s; }
// // //     :host(:hover) .controls button:not(.dot),
// // //     .controls:focus-within button:not(.dot) { opacity: 1; }

// // //     @media (hover: none) { .controls button:not(.dot) { opacity: 1; } }
// // //     @media (max-width: 760px) { .controls { position: static; translate: none; background: transparent; } }


// // //     @media (max-width: 760px) {
// // //       .slide { grid-template-columns: 1fr; grid-template-rows: 260px 1fr; height: auto; }
// // //       .photo { order: -1; border-radius: 0 0 40px 40px; }
// // //       .copy { padding: 1.5rem 1.25rem; }
// // //     }
// // //     @media (prefers-reduced-motion: reduce) { .slide, img, .dot { transition: none; } }
// // //   `,
// // // })
// // // export class HeroComponent implements OnDestroy {
// // //     readonly slides = SLIDES;
// // //     readonly index = signal(0);
// // //     paused = false;
// // //     startX = 0;

// // //     // ─── Autoplay
// // //     private readonly timer = setInterval(() => {
// // //         if (!this.paused && SLIDES.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.go(this.index() + 1);
// // //     }, DELAY);

// // //     ngOnDestroy(): void {
// // //         clearInterval(this.timer);
// // //     }

// // //     // ─── Actions
// // //     go(i: number): void {
// // //         this.index.set((i + SLIDES.length) % SLIDES.length);
// // //     }

// // //     swipe(event: TouchEvent): void {
// // //         const moved = event.changedTouches[0].clientX - this.startX;
// // //         if (Math.abs(moved) > 50) this.go(this.index() + (moved < 0 ? 1 : -1));
// // //         this.paused = false;
// // //     }
// // // }


// // import { Component, OnDestroy, signal } from '@angular/core';
// // import { RouterLink } from '@angular/router';

// // // ─── Slides (add or remove entries here)
// // const SLIDES = [
// //   { eyebrow: 'The art of thoughtful gifting', title: 'Make every moment', accent: 'sweeter.',
// //     text: 'Beautifully crafted chocolates, made personal. Give them something worth remembering.',
// //     image: 'assets/images/slider/carousel1.jpeg', alt: 'Assorted luxury chocolates', chips: ['🎁 Gift-ready', '💌 Personal notes'], cta: 'Discover our collection', link: '/collections' },
// //   { eyebrow: 'Made especially for you', title: 'Your box, your', accent: 'way.',
// //     text: 'Pick 4, 6, 9 or 12 pieces with the flavours and shapes you love.',
// //     image: 'assets/images/slider/carousel2.jpeg', alt: 'Handcrafted chocolate truffles', chips: ['🍫 6 flavours', '💛 5 shapes'], cta: 'Build a signature box', link: '/signature-box' },
// //   { eyebrow: 'Pure chocolate happiness', title: 'Bars worth', accent: 'sharing.',
// //     text: 'From Kunafa and dry fruit to dark, milk and white.',
// //     image: 'assets/images/slider/carousel3.jpeg', alt: 'Chocolate selection', chips: ['🌰 Dry fruit', '✨ Made your way'], cta: 'Choose your bar', link: '/chocolate-bars' },
// //     { eyebrow: 'The art of thoughtful gifting', title: 'Make every moment', accent: 'sweeter.',
// //     text: 'Beautifully crafted chocolates, made personal. Give them something worth remembering.',
// //     image: 'assets/images/bannerImage.jpeg', alt: 'Assorted luxury chocolates', chips: ['🎁 Gift-ready', '💌 Personal notes'], cta: 'Discover our collection', link: '/collections' },
  
// // ];

// // const DELAY = 6000;

// // @Component({
// //   selector: 'app-hero',
// //   imports: [RouterLink],
// //   host: {
// //     '(mouseenter)': 'paused = true', '(mouseleave)': 'paused = false',
// //     '(focusin)': 'paused = true', '(focusout)': 'paused = false',
// //     '(touchstart)': 'startX = $event.touches[0].clientX', '(touchend)': 'swipe($event)',
// //   },
// //   // ─── Template
// //   template: `
// //     <section aria-roledescription="carousel" aria-label="Delight Muse highlights">
// //       <div class="stage">
// //         @for (s of slides; track s.title; let i = $index) {
// //           <div class="slide" [class.on]="index() === i" [attr.inert]="index() === i ? null : ''">
// //             <div class="copy">
// //               <span class="brand">Delightmuse</span>
// //               <small>{{ s.eyebrow }}</small>
// //               <h2>{{ s.title }} <em>{{ s.accent }}</em></h2>
// //               <p>{{ s.text }}</p>
// //               <ul>
// //                 @for (c of s.chips; track c) {
// //                   <li>{{ c }}</li>
// //                 }
// //               </ul>
// //               <a [routerLink]="s.link">{{ s.cta }} ↗</a>
// //             </div>
// //             <div class="art">
// //               <div class="frame">
// //                 <div class="photo"><img [src]="s.image" [alt]="s.alt"></div>
// //                 <i class="choc heart" aria-hidden="true"></i>
// //                 <i class="choc truffle" aria-hidden="true"></i>
// //                 <i class="choc square" aria-hidden="true"></i>
// //               </div>
// //             </div>
// //           </div>
// //         }
// //       </div>

// //       @if (slides.length > 1) {
// //         <div class="controls">
// //           <button type="button" (click)="go(index() - 1)" aria-label="Previous slide">‹</button>
// //           @for (s of slides; track s.title; let i = $index) {
// //             <button type="button" class="dot" [class.on]="index() === i" (click)="go(i)" [attr.aria-label]="'Slide ' + (i + 1)"></button>
// //           }
// //           <button type="button" (click)="go(index() + 1)" aria-label="Next slide">›</button>
// //         </div>
// //       }
// //     </section>
// //   `,
// //   // ─── Styles
// //   styles: `
// //     :host { display: block; overflow: hidden; background: radial-gradient(circle at 20% 20%, #6b3f27, #2a160e 70%); color: #fbf6ef; }
// //     section { position: relative; padding-bottom: 2.5rem; }
// //     .stage { display: grid; }
// //     .slide { grid-area: 1 / 1; display: grid; grid-template-columns: 1fr 1fr; align-items: center; opacity: 0; visibility: hidden; transition: opacity .8s, visibility .8s; }
// //     .slide.on { opacity: 1; visibility: visible; }
// //     .copy { display: flex; flex-direction: column; align-items: flex-start; padding: 2rem 2rem 2rem 6vw; }
// //     .brand { font: italic 700 clamp(2rem, 4vw, 3.2rem) 'Playfair Display', serif; color: #d9b27c; }
// //     small { text-transform: uppercase; letter-spacing: 3px; margin-top: .75rem; }
// //     h2 { font-size: clamp(2.2rem, 4.2vw, 3.6rem); margin: .5rem 0; line-height: 1.1; }
// //     em { color: #d9b27c; }
// //     p { max-width: 42ch; margin: .25rem 0; }
// //     ul { display: flex; flex-wrap: wrap; gap: .5rem; list-style: none; padding: 0; }
// //     li { padding: .35rem .9rem; border: 1px solid #b98a45; border-radius: 999px; font-size: .9rem; }
// //     a { margin-top: .5rem; padding: .85rem 1.5rem; border-radius: 999px; background: #d9b27c; color: #2a160e; font-weight: 700; }

// //     /* ─── Art: the frame is always 9:7, so images are not cropped */
// //     .art { display: grid; place-items: center; padding: 2.5rem 5vw 1.5rem 1rem; }
// //     .frame { position: relative; width: 100%; max-width: 640px; aspect-ratio: 9 / 7; }
// //     .frame::before { content: ''; position: absolute; inset: 0; border: 2px solid #b98a45; border-radius: 36px; transform: translate(14px, 14px) rotate(2deg); }
// //     .photo { position: absolute; inset: 0; overflow: hidden; border: 6px solid #fbf6ef; border-radius: 36px; box-shadow: 0 24px 48px rgba(0,0,0,.4); }
// //     img { display: block; width: 100%; height: 100%; object-fit: cover; }

// //     /* ─── Floating chocolates */
// //     .choc { position: absolute; z-index: 1; box-shadow: inset 4px 4px 8px rgba(255,255,255,.25), inset -5px -5px 10px rgba(0,0,0,.35); animation: float 5s ease-in-out infinite; }
// //     .heart { top: -18px; left: -14px; width: 56px; height: 52px; background: #c8912e; box-shadow: none; clip-path: path('M28 52C4 36 0 24 4 13C10 -2 24 0 28 11C32 0 46 -2 52 13C56 24 52 36 28 52Z'); }
// //     .truffle { right: -16px; top: 30%; width: 52px; height: 52px; border-radius: 50%; background: #6b3f27; animation-delay: -1.5s; }
// //     .square { left: 8%; bottom: -20px; width: 48px; height: 48px; border-radius: 12px; background: #8a5a36; animation-delay: -3s; }
// //     @keyframes float { 50% { translate: 0 -12px; rotate: 8deg; } }

// //     /* ─── Controls */
// //     .controls { position: absolute; left: 50%; bottom: .75rem; translate: -50% 0; z-index: 2; display: flex; align-items: center; gap: .4rem; padding: .3rem .6rem; border-radius: 999px; background: rgba(42, 22, 14, .6); }
// //     button { border: 0; background: transparent; color: inherit; cursor: pointer; }
// //     button:not(.dot) { width: 22px; height: 22px; padding: 0; font-size: 1.1rem; line-height: 1; opacity: 0; transition: opacity .3s; }
// //     :host(:hover) button, .controls:focus-within button { opacity: 1; }
// //     .dot { width: 10px; height: 10px; padding: 0; border-radius: 999px; background: #8a6a52; transition: width .3s; }
// //     .dot.on { width: 30px; background: #d9b27c; }

// //     @media (hover: none) { button:not(.dot) { opacity: 1; } }
// //     @media (max-width: 760px) {
// //       .slide { grid-template-columns: 1fr; align-content: start; }
// //       .art { order: -1; padding: 2rem 1.5rem 1rem; }
// //       .copy { padding: 1rem 1.25rem; }
// //     }
// //     @media (prefers-reduced-motion: reduce) { .slide, .dot { transition: none; } .choc { animation: none; } }
// //   `,
// // })
// // export class HeroComponent implements OnDestroy {
// //   readonly slides = SLIDES;
// //   readonly index = signal(0);
// //   paused = false;
// //   startX = 0;

// //   // ─── Autoplay
// //   private readonly timer = setInterval(() => {
// //     if (!this.paused && SLIDES.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.go(this.index() + 1);
// //   }, DELAY);

// //   ngOnDestroy(): void {
// //     clearInterval(this.timer);
// //   }

// //   // ─── Actions
// //   go(i: number): void {
// //     this.index.set((i + SLIDES.length) % SLIDES.length);
// //   }

// //   swipe(event: TouchEvent): void {
// //     const moved = event.changedTouches[0].clientX - this.startX;
// //     if (Math.abs(moved) > 50) this.go(this.index() + (moved < 0 ? 1 : -1));
// //     this.paused = false;
// //   }
// // }


// import { Component, signal } from '@angular/core';
// import { RouterLink } from '@angular/router';

// // ─── Slides
// const PATH = 'assets/images/slider/';

// const SLIDES = [
//   { tab: 'Gifting', eyebrow: 'The art of thoughtful gifting', title: 'Make every moment', accent: 'sweeter.',
//     text: 'Beautifully crafted chocolates, made personal. Give them something worth remembering.',
//     image: 'carousel1.jpeg', alt: 'Assorted luxury chocolates', cta: 'Discover our collection', link: '/collections' },
//   { tab: 'Signature Box', eyebrow: 'Made especially for you', title: 'Your box, your', accent: 'way.',
//     text: 'Pick 4, 6, 9 or 12 pieces with the flavours and shapes you love.',
//     image: 'carousel2.jpeg', alt: 'Handcrafted chocolate truffles', cta: 'Build a signature box', link: '/signature-box' },
//   { tab: 'Bars', eyebrow: 'Pure chocolate happiness', title: 'Bars worth', accent: 'sharing.',
//     text: 'From Kunafa and dry fruit to dark, milk and white.',
//     image: 'carousel3.jpeg', alt: 'Chocolate selection', cta: 'Choose your bar', link: '/chocolate-bars' },
// ];

// @Component({
//   selector: 'app-hero',
//   imports: [RouterLink],
//   host: { '(touchstart)': 'startX = $event.touches[0].clientX', '(touchend)': 'swipe($event)' },
//   // ─── Template
//   template: `
//     <section aria-roledescription="carousel" aria-label="Delight Muse highlights">
//       <div class="stage">
//         @for (s of slides; track s.tab; let i = $index) {
//           <div class="slide" [class.on]="index() === i" [attr.inert]="index() === i ? null : ''">
//             <div class="copy">
//               <small>Delightmuse · {{ s.eyebrow }}</small>
//               <h2>{{ s.title }} <em>{{ s.accent }}</em></h2>
//               <p>{{ s.text }}</p>
//               <div class="actions">
//                 <a class="primary" [routerLink]="s.link">{{ s.cta }} →</a>
//                 <a routerLink="/contact">Talk to us</a>
//               </div>
//             </div>
//             <div class="photo"><img [src]="path + s.image" [alt]="s.alt"></div>
//           </div>
//         }
//       </div>

//       <div class="tabs">
//         @for (s of slides; track s.tab; let i = $index) {
//           <button type="button" [class.on]="index() === i" [attr.aria-current]="index() === i" (click)="go(i)">
//             <span class="line">
//               @if (index() === i) {
//                 <span (animationend)="go(i + 1)"></span>
//               }
//             </span>
//             <b>0{{ i + 1 }}</b> {{ s.tab }}
//           </button>
//         }
//       </div>
//     </section>
//   `,
//   // ─── Styles
//   styles: `
//     :host { display: block; background: linear-gradient(120deg, #fbf6ef 55%, #f1e1c8); color: #3b2016; }
//     section { max-width: 1280px; margin: auto; padding: 2rem 5vw 1.25rem; }
//     .stage { display: grid; }
//     .slide { grid-area: 1 / 1; display: grid; grid-template-columns: 5fr 6fr; gap: 3rem; align-items: center; visibility: hidden; transition: visibility .6s; }
//     .slide.on { visibility: visible; }
//     .copy > * { opacity: 0; translate: 0 24px; transition: opacity .5s, translate .5s; }
//     .on .copy > * { opacity: 1; translate: 0; }
//     .on h2 { transition-delay: .1s; } .on p { transition-delay: .2s; } .on .actions { transition-delay: .3s; }
//     small { text-transform: uppercase; letter-spacing: 3px; font-size: .75rem; color: #8a5a36; }
//     h2 { font-size: clamp(2.4rem, 5vw, 4.2rem); line-height: 1.05; margin: .75rem 0; }
//     em { color: #b98a45; }
//     p { max-width: 40ch; font-size: 1.05rem; }
//     .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem; margin-top: 1.5rem; }
//     a { font-weight: 700; border-bottom: 2px solid #b98a45; }
//     a.primary { padding: .9rem 1.6rem; border: 0; border-radius: 999px; background: #3b2016; color: #fff; }
//     .photo { aspect-ratio: 9 / 7; overflow: hidden; border-radius: 24px 140px 24px 24px; box-shadow: 0 30px 50px rgba(59,32,22,.2);
//       opacity: 0; scale: .96; transition: opacity .7s, scale .7s; }
//     .on .photo { opacity: 1; scale: 1; }
//     img { display: block; width: 100%; height: 100%; object-fit: cover; }

//     /* ─── Tabs */
//     .tabs { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 1rem; margin-top: 2rem; }
//     button { font: inherit; text-align: left; border: 0; background: none; color: inherit; cursor: pointer; padding: 0; opacity: .55; }
//     button.on { opacity: 1; }
//     .line { display: block; height: 3px; margin-bottom: .6rem; background: #e0ceb0; overflow: hidden; }
//     .line span { display: block; height: 100%; background: #3b2016; animation: fill 6s linear forwards; }
//     @keyframes fill { from { width: 0; } }
//     section:hover .line span, section:focus-within .line span { animation-play-state: paused; }

//     @media (max-width: 760px) {
//       .slide { grid-template-columns: 1fr; gap: 1.25rem; align-content: start; }
//       .photo { order: -1; }
//       button { font-size: .8rem; }
//     }
//     @media (prefers-reduced-motion: reduce) { .copy > *, .photo, .slide { transition: none; } .line span { animation: none; } }
//   `,
// })
// export class HeroComponent {
//   readonly slides = SLIDES;
//   readonly path = PATH;
//   readonly index = signal(0);
//   startX = 0;

//   // ─── Actions
//   go(i: number): void {
//     this.index.set((i + SLIDES.length) % SLIDES.length);
//   }

//   swipe(event: TouchEvent): void {
//     const moved = event.changedTouches[0].clientX - this.startX;
//     if (Math.abs(moved) > 50) this.go(this.index() + (moved < 0 ? 1 : -1));
//   }
// }


import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

// ─── Slides (images: public/assets/images/slider/carousel1.jpeg … carousel8.jpeg)
const SLIDES = [
  { title: 'Make every moment sweeter', tag: 'Thoughtful gifting', cta: 'Discover the collection', link: '/collections' },
  { title: 'Your box, your way', tag: 'Signature Box', cta: 'Build your box', link: '/signature-box' },
  { title: 'Bars worth sharing', tag: 'Chocolate bars', cta: 'Choose your bar', link: '/chocolate-bars' },
  { title: 'Make a wish', tag: 'Birthdays', cta: 'Explore birthday gifts', link: '/occasions' },
  { title: 'Sweet beginnings', tag: 'Weddings', cta: 'Explore wedding gifts', link: '/occasions' },
  { title: 'Made with love', tag: 'Anniversaries', cta: 'Explore anniversary gifts', link: '/occasions' },
  { title: 'Little big thank-yous', tag: 'Return gifts', cta: 'Explore return gifts', link: '/occasions' },
  { title: 'A gift that’s uniquely yours', tag: 'Personalised', cta: 'Start personalising', link: '/personalize' },
].map((s, i) => ({ ...s, image: `assets/images/slider/carousel${i + 1}.jpeg` }));

const RIBBON = ['Thoughtfully made', 'Made personal', 'Gift-ready', 'Pan-India delivery'];

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  // ─── Template
  template: `
    <section aria-roledescription="carousel" aria-label="Delight Muse highlights">
      <div class="stage" (pointerdown)="startX = $event.clientX; dragged = false" (pointerup)="drag($event)" (pointercancel)="startX = null">
        @for (s of slides; track s.image; let i = $index) {
          <article [class.on]="offset(i) === 0" [style.transform]="pose(i)" [style.opacity]="shade(i)" [style.z-index]="10 - distance(i)"
                   [style.visibility]="distance(i) > 2 ? 'hidden' : 'visible'" [attr.inert]="distance(i) > 2 ? '' : null" (click)="select(i)">
            <img [src]="s.image" [alt]="s.tag" draggable="false">
            @if (offset(i) === 0) {
              <div class="caption">
                <span>{{ s.tag }}</span>
                <h2>{{ s.title }}</h2>
                <a [routerLink]="s.link">{{ s.cta }} →</a>
              </div>
              <i class="progress" (animationend)="go(index() + 1)"></i>
            }
          </article>
        }
        <button type="button" class="prev" (click)="go(index() - 1)" aria-label="Previous slide">‹</button>
        <button type="button" class="next" (click)="go(index() + 1)" aria-label="Next slide">›</button>
      </div>
    </section>
  `,
  // ─── Styles
  styles: `
    :host { display: block; overflow: hidden; color: #fbf6ef; background: radial-gradient(ellipse at 50% 40%, #7a4a2e, #24120b 70%); }
    header { text-align: center; padding-top: 1.5rem; }
    h1 { margin: 0; font: italic 700 clamp(2.4rem, 5vw, 3.8rem) 'Playfair Display', serif; color: #e6bf86; animation: rise 1s ease both; }
    header p { margin: 0; letter-spacing: 4px; text-transform: uppercase; font-size: .75rem; animation: rise 1s .2s ease both; }

    /* ─── Stage */
    .stage { position: relative; display: grid; justify-items: center; perspective: 1400px; padding: 1.5rem 0 2rem; touch-action: pan-y; }
    article { grid-area: 1 / 1; position: relative; width: min(84vw, 660px); aspect-ratio: 9 / 7; overflow: hidden; border-radius: 28px; cursor: pointer;
      box-shadow: 0 30px 60px rgba(0,0,0,.55); transition: transform .9s cubic-bezier(.22,1,.36,1), opacity .9s, visibility .9s; }
    article.on { cursor: grab; }
    img { width: 100%; height: 100%; object-fit: cover; }
    .on img { animation: zoom 7s ease-out both; }
    .caption { position: absolute; inset: auto 0 0; padding: 4rem 1.75rem 1.5rem; background: linear-gradient(transparent, rgba(30,14,8,.92)); }
    .caption > * { animation: rise .7s ease both; }
    .caption span { display: inline-block; letter-spacing: 3px; text-transform: uppercase; font-size: .7rem; color: #e6bf86; animation-delay: .25s; }
    h2 { margin: .25rem 0 .75rem; font-size: clamp(1.4rem, 3vw, 2.3rem); animation-delay: .35s; }
    a { display: inline-block; padding: .7rem 1.3rem; border-radius: 999px; background: #e6bf86; color: #2a160e; font-weight: 700; animation-delay: .45s; }
    .progress { position: absolute; left: 0; top: 0; height: 4px; background: #e6bf86; animation: fill 5s linear forwards; }
    .stage:hover .progress, .stage:focus-within .progress { animation-play-state: paused; }
    button { position: absolute; z-index: 20; top: 50%; translate: 0 -50%; width: 44px; height: 44px; border-radius: 50%; border: 1px solid #e6bf86;
      background: rgba(36,18,11,.7); color: inherit; font-size: 1.5rem; cursor: pointer; transition: background .25s; }
    button:hover { background: #e6bf86; color: #2a160e; }
    .prev { left: 3vw; } .next { right: 3vw; }

    /* ─── Scrolling ribbon */
    .ribbon { overflow: hidden; border-top: 1px solid rgba(230,191,134,.3); padding: .7rem 0; }
    .ribbon div { display: flex; width: max-content; animation: scroll 22s linear infinite; }
    .ribbon span { min-width: 25vw; padding-right: 2rem; white-space: nowrap; letter-spacing: 2px; text-transform: uppercase; font-size: .8rem; }

    @keyframes rise { from { opacity: 0; translate: 0 22px; } }
    @keyframes zoom { from { scale: 1.12; } }
    @keyframes fill { from { width: 0; } to { width: 100%; } }
    @keyframes scroll { to { transform: translateX(-50%); } }
    @media (max-width: 600px) { .caption { padding: 2rem 1rem .75rem; } .caption span { display: none; } button { width: 34px; height: 34px; } .prev { left: .25rem; } .next { right: .25rem; } }
    @media (prefers-reduced-motion: reduce) { article { transition: none; } h1, header p, .caption > *, .on img, .progress, .ribbon div { animation: none; } }
  `,
})
export class HeroComponent {
  readonly slides = SLIDES;
  readonly ribbon = RIBBON;
  readonly index = signal(0);
  startX: number | null = null;
  dragged = false;

  // ─── Positioning
  offset(i: number): number {
    const n = SLIDES.length;
    const half = Math.floor(n / 2);
    return ((i - this.index() + n + half) % n) - half;
  }

  distance(i: number): number {
    return Math.abs(this.offset(i));
  }

  pose(i: number): string {
    const o = this.offset(i);
    return `translateX(${o * 48}%) scale(${1 - Math.abs(o) * 0.18}) rotateY(${-Math.sign(o) * 28}deg)`;
  }

  shade(i: number): number {
    return [1, 0.65, 0.3][this.distance(i)] ?? 0;
  }

  // ─── Actions
  go(i: number): void {
    this.index.set((i + SLIDES.length) % SLIDES.length);
  }

  select(i: number): void {
    if (!this.dragged) this.go(i); // ignore the click that ends a drag
  }

  drag(event: PointerEvent): void {
    if (this.startX === null) return;
    const moved = event.clientX - this.startX;
    this.dragged = Math.abs(moved) > 50;
    if (this.dragged) this.go(this.index() + (moved < 0 ? 1 : -1));
    this.startX = null;
  }
}