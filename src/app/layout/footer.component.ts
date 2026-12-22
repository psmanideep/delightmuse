import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from '../layout/header.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
})
export class FooterComponent extends HeaderComponent {
  public date = new Date();
  constructor(private pRouter: Router) {
    super(pRouter);
  }
}
