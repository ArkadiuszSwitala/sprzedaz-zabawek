import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-categories',
  imports: [NgOptimizedImage],
  templateUrl: './main-categories.html',
  styleUrl: './main-categories.scss',
})
export class MainCategories {
  constructor(private router: Router) {}

  onCategory(category: string) {
    this.router.navigate(['/oferty'], {
      queryParams: { category: category },
    });
  }

  categories = [
    {
      id: 1,
      name: 'AGD',
      param: 'agd',
      imageUrl: 'images/toy.png',
    },
    {
      id: 2,
      name: 'Antystresowe',
      param: 'antystresowe',
      imageUrl: 'images/toy.png',
    },
    {
      id: 3,
      name: 'Bujaki,skoczki',
      param: 'agdbujaki-skoczki',
      imageUrl: 'images/toy.png',
    },
    {
      id: 4,
      name: 'Dla niemowląt',
      param: 'dla-niemowlat',
      imageUrl: 'images/toy.png',
    },
    {
      id: 5,
      name: 'Do kąpieli',
      param: 'do-kapieli',
      imageUrl: 'images/toy.png',
    },
    {
      id: 6,
      name: 'Edukacyjne',
      param: 'edukacyjne',
      imageUrl: 'images/toy.png',
    },
  ];
}
