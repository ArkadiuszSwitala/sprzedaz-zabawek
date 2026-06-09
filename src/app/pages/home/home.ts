import { Component } from '@angular/core';
import { MainBanner } from '../../components/main-banner/main-banner';
import { MainCategories } from '../../components/main-categories/main-categories';
import { MainRecently } from '../../components/main-recently/main-recently';

@Component({
  selector: 'app-home',
  imports: [MainBanner, MainCategories, MainRecently],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
