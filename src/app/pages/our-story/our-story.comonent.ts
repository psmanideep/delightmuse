import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderBannerComponent } from '../../shared/order-banner.component';

const VALUES = [
  { title: 'Thoughtfully made', text: 'Every box is crafted with care.' },
  { title: 'Made personal', text: 'Your story, in chocolate.' },
  { title: 'Gift-ready', text: 'Beautifully presented, ready to give.' },
  { title: 'Sustainable sourcing', text: 'Ethically sourced ingredients.' },
  { title: 'Customizable', text: 'Tailored to your preferences.' },
];
const STEPS = [
  'Choose your favourite chocolate collection',
  'Add a photo, name, logo or personal message',
  'We craft, pack and deliver your special gift',
];

@Component({
  selector: 'app-our-story',
  imports: [RouterLink, OrderBannerComponent],
  templateUrl: './our-story.component.html',
  styleUrls: ['./our-story.component.css'],
})
export class OurStoryComponent {
  readonly values = VALUES;
  readonly steps = STEPS;
  readonly IMG = 'https://images.unsplash.com/photo-';
  readonly Q = '?auto=format&fit=crop&w=1100&q=85';
}