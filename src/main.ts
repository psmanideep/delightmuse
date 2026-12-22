import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { AppComponent } from './app/app.component';
import { HomeComponent } from './app/pages/home/home.component';
import { SignatureBoxComponent } from './app/pages/signature-box/signature-box.component';
import { ChocolateBarsComponent } from './app/pages/chocolate-bars/chocolate-bars.component';
import { ContactComponent } from './app/pages/contact/contact.component';
import { OurStoryComponent } from './app/pages/our-story/our-story.comonent';

const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Delightmuse | Make Every Moment Sweeter' },
  { path: 'collections', component: HomeComponent, title: 'Delightmuse | Collections' },
  { path: 'occasions', component: HomeComponent, title: 'Delightmuse | Occasions' },
  { path: 'personalize', component: HomeComponent, title: 'Delightmuse | Personalize' },
  { path: 'contact', component: ContactComponent, title: 'Delightmuse | Contact' },
  { path: 'our-story', component: OurStoryComponent, title: 'Delightmuse | Our Story' },
  { path: 'signature-box', component: SignatureBoxComponent, title: 'Delightmuse | Signature Box' },
  { path: 'chocolate-bars', component: ChocolateBarsComponent, title: 'Delightmuse | Chocolate Bars' },
  { path: '**', redirectTo: '' },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'disabled', scrollPositionRestoration: 'top' }),
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
  ],
}).catch(console.error);
