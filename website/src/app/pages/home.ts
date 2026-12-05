import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeskService } from '../desk.service';
import { ElectionRows } from '../election-rows';
import {
  addDays,
  electionsInWindow,
  featuredEpisode,
  monthLabel,
  proseBlocks,
  todayISO,
  toRows,
  upcomingEpisode,
  weekLabel,
} from '../format';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ElectionRows],
  templateUrl: './home.html',
})
export class HomePage {
  private readonly desk = inject(DeskService);
  readonly today = todayISO();
  readonly weekLabel = weekLabel;
  readonly month = monthLabel(this.today.slice(0, 7));

  readonly episode = computed(() => {
    const desk = this.desk.snapshot();
    return desk ? featuredEpisode(desk.episodes, this.today) : null;
  });

  readonly next = computed(() => {
    const desk = this.desk.snapshot();
    return desk ? upcomingEpisode(desk.episodes, this.today) : null;
  });

  readonly fortnight = computed(() => {
    const desk = this.desk.snapshot();
    if (!desk) return [];
    return toRows(desk.countries, electionsInWindow(desk.elections, this.today, addDays(this.today, 14)));
  });

  readonly structure = computed(() => {
    const desk = this.desk.snapshot();
    const episode = this.episode();
    if (!desk || !episode) return null;
    return desk.structures.find((item) => item.slug === episode.structureSlug) ?? null;
  });

  readonly regime = computed(() => {
    const desk = this.desk.snapshot();
    if (!desk) return [];
    return desk.regimeEvents.filter((event) => event.date.slice(0, 7) === this.today.slice(0, 7));
  });

  readonly saturdayLine = computed(() => {
    const episode = this.episode();
    if (!episode) return 'When a brief publishes, Saturday answers how that government is chosen.';
    return episode.saturdayFocus ?? episode.dek;
  });

  readonly sundayLine = computed(() => {
    const episode = this.episode();
    if (!episode) return 'Sunday names the office, the day, and what that ballot cannot change.';
    return episode.sundayFocus ?? 'Open the brief for the ballot day, the offices, and the next 14 days.';
  });

  readonly openPreview = computed(() => {
    const episode = this.episode();
    const open = episode?.sections.find((section) => section.heading === 'Open');
    if (!open?.body) return null;
    return proseBlocks(open.body).slice(0, 2);
  });

  countryName(id: string): string {
    return this.desk.snapshot()?.countries.find((country) => country.id === id)?.name ?? id;
  }
}
