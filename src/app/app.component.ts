import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { ScrollTopComponent } from './shared/scroll-top.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ScrollTopComponent],
  template: '<app-header /><main><router-outlet /></main><app-footer /><app-scroll-top />',
})
export class AppComponent {}
