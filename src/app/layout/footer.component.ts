import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from '../layout/header.component';
import { SocialLinksComponent } from '../shared/social-links.component';
@Component({
  selector: 'app-footer',
  imports: [RouterLink, SocialLinksComponent],
  templateUrl: './footer.component.html',
})
export class FooterComponent extends HeaderComponent {
  public date = new Date();
  constructor(private pRouter: Router) {
    super(pRouter);
  }
}
