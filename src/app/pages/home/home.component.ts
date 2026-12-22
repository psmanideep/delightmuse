import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderBannerComponent } from '../../shared/orderbanner';
import { OccasionsComponent } from '../../shared/occassions';
import { NewsletterComponent } from '../../shared/newsletter.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, OccasionsComponent, OrderBannerComponent, NewsletterComponent],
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
