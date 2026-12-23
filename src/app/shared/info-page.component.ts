import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { config } from '../config';

interface Item { q: string; a: string; }
interface Page { title: string; intro: string; items: Item[]; }

const PAGES: Record<string, Page> = {
  shipping: {
    title: 'Shipping & Delivery',
    intro: 'We ship across India. Here is what to expect.',
    items: [
      { q: 'Delivery time', a: 'Orders are prepared in [x] working days and usually arrive [x–y] days after dispatch. Custom orders may take longer. We confirm the expected date before you pay.' },
      { q: 'Charges', a: 'Delivery charges depend on your PIN code and order size. We tell you the full price, including charges and taxes, before you pay.' },
      { q: 'Keeping chocolate fresh', a: 'Chocolate is sensitive to heat. Please make sure someone can receive the parcel, and store it somewhere cool and dry, away from sunlight.' },
      { q: 'Damaged or wrong items', a: 'Contact us within [48 hours] of delivery with your order details and photos. We will offer a replacement or refund.' },
      { q: 'Cancellations and refunds', a: 'You may cancel before we begin preparing your order. Personalised orders cannot be cancelled once production starts, unless they are faulty or not as described. Approved refunds reach the original payment method in [x] working days.' },
      { q: 'Late delivery', a: 'If your order is delayed beyond the confirmed date, contact us and we will help, including with a refund where it is due.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    intro: 'Quick answers before you order.',
    items: [
      { q: 'How do I order?', a: 'Design your box or bar on our website and send it to us on WhatsApp. We confirm price and delivery date before you pay.' },
      { q: 'Can I personalise a gift?', a: 'Yes. You can add a photo, name, logo or personal message. Please share only content you have the right to use.' },
      { q: 'What box sizes are available?', a: 'Signature boxes come in 4, 6, 9 and 12 pieces.' },
      { q: 'What about allergens?', a: 'Please tell us about any allergy before ordering and check the product label. Ingredients may include milk, nuts and soy. [Confirm your kitchen’s cross-contamination statement.]' },
      { q: 'How long do chocolates stay fresh?', a: 'Check the best-before date on your pack, and store it somewhere cool and dry.' },
      { q: 'Do you take bulk or corporate orders?', a: 'Yes. Contact us with your quantity, occasion and required date.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: `This policy explains how ${config.business} (“Delight Muse”) handles your personal data.`,
    items: [
      { q: 'What we collect', a: 'Your name, phone number, email, delivery address (including a gift recipient’s), order and personalisation details, and messages you send us.' },
      { q: 'Why we use it', a: 'To answer enquiries, prepare and deliver orders, meet legal and tax duties, and send updates only if you asked for them.' },
      { q: 'Your consent', a: 'We use your data for the purpose you gave it. You can withdraw consent at any time by emailing us. This does not affect earlier use.' },
      { q: 'Who we share it with', a: 'Delivery partners and the service providers that help us run the business, and authorities where the law requires. We do not sell your data.' },
      { q: 'Other services', a: 'WhatsApp, Google Maps, Google reviews and Google Fonts are run by others, who receive data such as your IP address or messages under their own policies, including Google’s Privacy Policy (policies.google.com/privacy).' },
      { q: 'Retention and security', a: 'We keep data only as long as needed for the purpose or required by law, and use reasonable safeguards to protect it.' },
      { q: 'Your rights', a: 'You may ask to access, correct or erase your data, nominate someone to act for you, or raise a grievance. Where the law provides, you may then complain to the Data Protection Board of India.' },
      { q: 'Children', a: 'Orders should be placed by adults aged 18 or over. We do not knowingly collect children’s data without verifiable parental consent.' },
    ],
  },
};

@Component({
  selector: 'app-info-page',
  imports: [RouterLink],
  template: `
    <section>
      <h1>{{ page().title }}</h1>
      <p>{{ page().intro }}</p>

      @for (item of page().items; track item.q) {
        <details [open]="data()['page'] !== 'faqs'">
          <summary>{{ item.q }}</summary>
          <p>{{ item.a }}</p>
        </details>
      }

      <aside>
        <h2>Need help?</h2>
        <p>{{ config.grievance }}</p>
        <a routerLink="/contact">Contact us</a>
      </aside>
      <small>Last updated: {{ config.updatedDate }}</small>
    </section>
  `,
  styles: `
    :host { display: block; background: #ffffff; }
    section { max-width: 820px; margin: auto; padding: 4rem 1.25rem; }
    h1 { font-size: clamp(2rem, 5vw, 3rem); }
    details { background: #fff; border: 1px solid #ecdcc4; border-radius: 12px; padding: 1rem 1.25rem; margin-bottom: .75rem; }
    summary { font-weight: 700; cursor: pointer; }
    aside { background: #f5ebdc; border-radius: 16px; padding: 1.5rem; margin: 2rem 0 1rem; }
    aside a { font-weight: 700; text-decoration: underline; }
  `,
})
export class InfoPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly data = toSignal(this.route.data, { requireSync: true });
  readonly config = config;

  page(): Page {
    return PAGES[this.data()['page']];
  }
}