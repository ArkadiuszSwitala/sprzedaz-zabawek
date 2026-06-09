import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Offers } from './pages/offers/offers';
import { SingleOffer } from './pages/single-offer/single-offer';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'oferty',
    component: Offers,
  },
  {
    path: 'oferty/:url',
    component: SingleOffer,
  },
];
