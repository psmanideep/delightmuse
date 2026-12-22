import { Component, signal } from '@angular/core';

// ─── Constants
const EMAIL = 'hello@delightmuse.in';
const FORM_ENDPOINT = ''; // newsletter service URL; empty opens the visitor's email app
const PERKS = ['🍫 New collections', '🎁 Gifting ideas', '✨ Festive reminders'];

@Component({
    selector: 'app-newsletter',
    // ─── Template
    template: `
    <section class="card">
      <div>
        <div class="eyebrow">The sweet list</div>
        <h2>Never miss a sweet moment.</h2>
        <p>Fresh flavours and gifting inspiration, delivered to your inbox.</p>
        <ul>
          @for (perk of perks; track perk) {
            <li>{{ perk }}</li>
          }
        </ul>
      </div>

      <div>
        @if (done()) {
          <p class="done" role="status">{{ done() }}</p>
        } @else {
          <form (submit)="signUp($event, email)">
            <input #email type="email" name="email" autocomplete="email" placeholder="Your email address" aria-label="Email address" required>
            <button type="submit" [disabled]="sending()">{{ sending() ? 'Joining…' : 'Join the list' }}</button>
          </form>
          <p class="note" role="status">{{ error() || 'Unsubscribe any time.' }}</p>
        }
      </div>
    </section>
  `,
    // ─── Styles
    styles: `
    .card { display: grid; grid-template-columns: 1.2fr 1fr; gap: 2.5rem; align-items: center; padding: 75px 7%;
     background: #f4eee5 }
    small { text-transform: uppercase; letter-spacing: 3px; color: #d9b27c; }
    h2 { font-size: clamp(1.8rem, 3.5vw, 2.8rem); margin: .5rem 0; }
    ul { display: flex; flex-wrap: wrap; gap: .5rem; list-style: none; padding: 0; }
    li { padding: .35rem .9rem; border: 1px solid #b98a45; border-radius: 999px; font-size: .9rem; }
    form { display: flex; flex-wrap: wrap; gap: .5rem; padding: .5rem; background: #fbf6ef; border-radius: 16px; }
    input { flex: 1 1 200px; font: inherit; border: 0; background: transparent; padding: .8rem; color: #3b2016; outline: none; }
    button { flex: 1 0 auto; font: inherit; font-weight: 700; border: 0; border-radius: 12px; padding: .8rem 1.4rem;
      background: #b98a45; color: #2a160e; cursor: pointer; transition: transform .25s, background .25s; }
    button:hover { background: #d9b27c; transform: translateY(-2px); }
    .note { font-size: .85rem; opacity: .75; }
    .done { font-size: 1.3rem; text-align: center; }
    @media (max-width: 760px) { .card { grid-template-columns: 1fr; padding: 2rem 1.25rem; } }
  `,
})
export class NewsletterComponent {
    readonly perks = PERKS;
    readonly sending = signal(false);
    readonly done = signal('');
    readonly error = signal('');

    // ─── Actions
    async signUp(event: Event, input: HTMLInputElement): Promise<void> {
        event.preventDefault();
        const email = input.value;
        this.error.set('');

        if (!FORM_ENDPOINT) {
            location.href = `mailto:${EMAIL}?subject=Newsletter signup&body=${encodeURIComponent('Please add ' + email + ' to your list.')}`;
            this.done.set('Almost there: press send in your email app to join.');
            return;
        }

        this.sending.set(true);
        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ email }),
            });
            if (!res.ok) throw new Error(`Signup service ${res.status}`);
            this.done.set('You’re on the list. Sweet news is coming!');
        } catch {
            this.error.set('That didn’t go through. Please try again.');
        } finally {
            this.sending.set(false);
        }
    }
}