import { Component, input } from '@angular/core';
import { RecentlyItem } from '../../services/items';
import { NgOptimizedImage } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-item-list',
  imports: [NgOptimizedImage],
  templateUrl: './item-list.html',
  styleUrl: './item-list.scss',
})
export class ItemList {
  items = input<RecentlyItem[]>([]);

  constructor(private router: Router) {}

  onItem(url: string) {
    this.router.navigate(['/oferty', url]);
  }
}
