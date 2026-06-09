import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Items {
  getRecentlyItems(): RecentlyItem[] {
    // mock
    return [
      {
        id: '0',
        name: 'Konik na biegunach',
        condition: 'uzywany',
        town: 'Bydgoszcz',
        created: '09-06-2026',
        price: 12,
        imageUrl: 'images/toy.png',
        url: 'konik-na-biegunach-1',
      },
      {
        id: '1',
        name: 'Konik na biegunach',
        condition: 'uzywany',
        town: 'Bydgoszcz',
        created: '09-06-2026',
        price: 12,
        imageUrl: 'images/toy.png',
        url: 'konik-na-biegunach-1',
      },
      {
        id: '2',
        name: 'Konik na biegunach',
        condition: 'uzywany',
        town: 'Bydgoszcz',
        created: '09-06-2026',
        price: 12,
        imageUrl: 'images/toy.png',
        url: 'konik-na-biegunach-2',
      },
      {
        id: '3',
        name: 'Konik na biegunach',
        condition: 'uzywany',
        town: 'Bydgoszcz',
        created: '09-06-2026',
        price: 12,
        imageUrl: 'images/toy.png',
        url: 'konik-na-biegunach-3',
      },
      {
        id: '4',
        name: 'Konik na biegunach',
        condition: 'uzywany',
        town: 'Bydgoszcz',
        created: '09-06-2026',
        price: 12,
        imageUrl: 'images/toy.png',
        url: 'konik-na-biegunach-4',
      },
      {
        id: '5',
        name: 'Konik na biegunach',
        condition: 'uzywany',
        town: 'Bydgoszcz',
        created: '09-06-2026',
        price: 12,
        imageUrl: 'images/toy.png',
        url: 'konik-na-biegunach-5',
      },
    ];
  }
}

export interface RecentlyItem {
  id: string;
  name: string;
  condition: string;
  town: string;
  created: string;
  price: number;
  imageUrl: string;
  url: string;
}
