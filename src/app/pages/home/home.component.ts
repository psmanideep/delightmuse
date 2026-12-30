import { Component, signal } from '@angular/core';
import { OrderBannerComponent } from '../../shared/order-banner.component';
import { OccasionsComponent } from '../../shared/occassions.component';
import { NewsletterComponent } from '../../shared/newsletter.component';
import { TrustComponent } from '../../shared/trust.component';
import { CollectionsComponent } from '../../shared/collections.component';
import { HeroComponent } from '../../shared/hero.component';
import { TestimonialsComponent } from '../../shared/testimonials.component';

@Component({
  selector: 'app-home',
  imports: [
    OccasionsComponent, TrustComponent, OrderBannerComponent, 
    NewsletterComponent, CollectionsComponent, HeroComponent, TestimonialsComponent],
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
