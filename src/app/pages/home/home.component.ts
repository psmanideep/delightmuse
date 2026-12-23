import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderBannerComponent } from '../../shared/order-banner.component';
import { OccasionsComponent } from '../../shared/occassions.component';
import { NewsletterComponent } from '../../shared/newsletter.component';
import { TrustComponent } from '../../shared/trust.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, OccasionsComponent, TrustComponent, OrderBannerComponent, NewsletterComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly toast = signal('');

  signUp(event: Event): void {
    event.preventDefault();
    (event.target as HTMLFormElement).reset();
    this.toast.set('Thank you for signing up!');
    setTimeout(() => this.toast.set(''), 3000);
  }
}
