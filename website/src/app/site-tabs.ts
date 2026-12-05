import { Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { DeskService } from './desk.service';
import { weekLabel } from './format';

interface PageHeading {
  id: string;
  text: string;
  nested: boolean;
}

@Component({
  selector: 'app-site-tabs',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-tabs.html',
})
export class SiteTabs {
  private readonly router = inject(Router);
  private readonly desk = inject(DeskService);
  readonly open = signal(false);
  readonly headings = signal<PageHeading[]>([]);
  readonly weekLabel = weekLabel;

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.close();
      setTimeout(() => this.collectHeadings(), 0);
    });
  }

  countries() {
    return this.desk.snapshot()?.countries ?? [];
  }

  episodes() {
    return this.desk.snapshot()?.episodes ?? [];
  }

  structures() {
    return this.desk.snapshot()?.structures ?? [];
  }

  toggle(): void {
    const next = !this.open();
    this.open.set(next);
    document.body.classList.toggle('site-index-open', next);
    if (next) this.collectHeadings();
  }

  close(): void {
    this.open.set(false);
    document.body.classList.remove('site-index-open');
  }

  jump(id: string): void {
    this.close();
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }

  private collectHeadings(): void {
    const items: PageHeading[] = [];
    document.querySelectorAll('main h2, main h3').forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      const text = node.textContent?.trim();
      if (!text) return;
      if (!node.id) {
        node.id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
      }
      items.push({ id: node.id, text, nested: node.tagName === 'H3' });
    });
    this.headings.set(items);
  }
}
