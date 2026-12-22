import { AfterViewChecked, Component, ElementRef, signal, viewChild } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouterLinkActive } from '@angular/router';
import { config } from '../config';

const HOME_SECTIONS = ['collections', 'occasions', 'personalize'];

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  host: { '(window:scroll)': 'onScroll()', '(window:resize)': 'moveIndicator()' },
  styles: `
    .nav { position: relative; }
    .nav a { cursor: pointer; transition: color .6s ease; }
    .nav a.active { color: #8a5a36; }
    .indicator { position: absolute; left: 0; top: 0; height: 3px; width: 0; border-radius: 3px;
      background: #b98a45; opacity: 0; pointer-events: none;
      transition: transform .6s cubic-bezier(.65, 0, .35, 1), width .6s cubic-bezier(.65, 0, .35, 1), opacity .3s; }
  `,
})
export class HeaderComponent {
  readonly config = config;
  readonly open = signal(false);
  activeSection = signal('');
  private readonly indicator = viewChild<ElementRef<HTMLElement>>('indicator');


  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.activeSection.set(this.router.url.split('?')[0].replace('/', ''));
        this.scrollToSection(this.activeSection());
      });
  }


  ngAfterViewChecked(): void {
    this.moveIndicator();
  }

  moveIndicator(): void {
    const bar = this.indicator()?.nativeElement;
    if (!bar) return;

    const link = bar.parentElement?.querySelector<HTMLElement>('a.active');
    bar.style.opacity = link ? '1' : '0';
    if (!link) return;

    bar.style.width = `${link.offsetWidth}px`;
    bar.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop + link.offsetHeight + 4}px)`;
  }

  navigateToSection(section: string) {
    this.activeSection.set(section);
    this.router.navigate(['/' + section]);
  }

  private scrollToSection(section: string) {
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setTimeout(() => {
      if (HOME_SECTIONS.includes(section)) {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }, 100);
  }

  onScroll(): void {
    const path = this.router.url.split(/[?#]/)[0].slice(1);
    if (path && !HOME_SECTIONS.includes(path)) return; // home page only

    const line = (document.querySelector('.header')?.clientHeight ?? 0) + 40;
    const current = HOME_SECTIONS.find(id => {
      const box = document.getElementById(id)?.getBoundingClientRect();
      return box && box.top <= line && box.bottom > line;
    });
    this.activeSection.set(current ?? '');
  }
}
