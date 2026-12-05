import { Routes } from '@angular/router';
import { CalendarPage } from './pages/calendar';
import { CountriesPage } from './pages/countries';
import { CountryPage } from './pages/country';
import { DeskPage } from './pages/desk';
import { EpisodePage } from './pages/episode';
import { EpisodesPage } from './pages/episodes';
import { HomePage } from './pages/home';
import { NotFoundPage } from './pages/not-found';
import { StructurePage } from './pages/structure';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Democracy This Weekend' },
  { path: 'desk', component: DeskPage, title: 'How the desk works · Democracy This Weekend' },
  { path: 'calendar', component: CalendarPage, title: 'Calendar · Democracy This Weekend' },
  { path: 'countries', component: CountriesPage, title: 'Countries · Democracy This Weekend' },
  { path: 'countries/:id', component: CountryPage },
  { path: 'episodes', component: EpisodesPage, title: 'Episodes · Democracy This Weekend' },
  { path: 'episodes/:slug', component: EpisodePage },
  { path: 'structures/:slug', component: StructurePage },
  { path: '**', component: NotFoundPage, title: 'Not found · Democracy This Weekend' },
];
