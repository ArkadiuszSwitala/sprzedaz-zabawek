import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Top } from './components/top/top';
import { MainBanner } from './components/main-banner/main-banner';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Top, MainBanner, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('sprzedaz-zabawek');
}
