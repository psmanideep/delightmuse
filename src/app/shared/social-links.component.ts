import { Component } from '@angular/core';
import { faFacebookF, faInstagram, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import {config} from '../config';

// ─── Constants (replace with your links; an empty url hides the icon)
const LINKS = [
  { name: 'Instagram', url: config.instagram, icon: faInstagram },
  { name: 'Facebook', url: config.facebook, icon: faFacebookF },
  { name: 'YouTube', url: config.youtube, icon: faYoutube },
  { name: 'WhatsApp', url: config.whatsapp, icon: faWhatsapp },
].filter(link => link.url);

@Component({
  selector: 'app-social-links',
  // ─── Template
  template: `
    @for (l of links; track l.name) {
      <a [href]="l.url" target="_blank" rel="noopener" [attr.aria-label]="'Delight Muse on ' + l.name" [title]="l.name">
        <svg [attr.viewBox]="'0 0 ' + l.icon.icon[0] + ' ' + l.icon.icon[1]" aria-hidden="true">
          <path [attr.d]="l.icon.icon[4]" />
        </svg>
      </a>
    }
  `,
  // ─── Styles
  styles: `
    :host { display: flex; gap: .75rem; margin-top: 1rem; }
    a { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 1px solid currentColor; transition: .25s; }
    a:hover { background: #b98a45; border-color: #b98a45; translate: 0 -3px; color: #fff; }
    svg { width: 18px; height: 18px; fill: currentColor; }
  `,
})
export class SocialLinksComponent {
  readonly links = LINKS;
}