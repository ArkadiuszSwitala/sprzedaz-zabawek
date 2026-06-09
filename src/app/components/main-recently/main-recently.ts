import { Component, OnInit, signal } from '@angular/core';
import { ItemList } from '../item-list/item-list';
import { Items, RecentlyItem } from '../../services/items';

@Component({
  selector: 'app-main-recently',
  imports: [ItemList],
  templateUrl: './main-recently.html',
  styleUrl: './main-recently.scss',
})
export class MainRecently implements OnInit {
  recentlyitems = signal<RecentlyItem[]>([]);

  constructor(private itemsService: Items) {}

  ngOnInit() {
    this.getRecentlyItems();
  }

  getRecentlyItems() {
    this.recentlyitems.set(this.itemsService.getRecentlyItems());
  }
}
