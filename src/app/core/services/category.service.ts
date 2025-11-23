import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  categoriesItems() {
    return [
      {
        title: 'Visiting Cards',
        img: 'assets/images/category/Explore-all-categories_Business-Cards-01.webp',
        link: '/',
      },
      {
        title: 'Stationery, Letterheads & Notebooks',
        img: 'assets/images/category/Explore-all-categories_Mugs_-Albums-and-Gifts-01.webp',
        link: '/',
      },
      {
        title: 'Stamps and Ink',
        img: 'assets/images/category/Explore-all-categories_Business-Cards-01.webp',
        link: '/',
      },
      {
        title: 'Signs, Posters & Marketing Materials',
        img: 'assets/images/category/Explore-all-categories_Mugs_-Albums-and-Gifts-01.webp',
        link: '/',
      },
      {
        title: 'Labels, Stickers & Packaging',
        img: 'assets/images/category/Explore-all-categories_Business-Cards-01.webp',
        link: '/',
      },
      {
        title: 'Clothing, Caps & Bags',
        img: 'assets/images/category/Explore-all-categories_Mugs_-Albums-and-Gifts-01.webp',
        link: '/',
      },
      {
        title: 'Mugs, Albums & Gifts',
        img: 'assets/images/category/Explore-all-categories_Mugs_-Albums-and-Gifts-01.webp',
        link: '/',
      },
      {
        title: 'Custom Polo T-shirts',
        img: 'assets/images/category/Explore-all-categories_Mugs_-Albums-and-Gifts-01.webp',
        link: '/',
      },
      {
        title: 'Calendars, Notebooks & Diaries',
        img: 'assets/images/category/Explore-all-categories_Mugs_-Albums-and-Gifts-01.webp',
        link: '/',
      },
      {
        title: 'Custom Winter Wear',
        img: 'assets/images/category/Explore-all-categories_Business-Cards-01.webp',
        link: '/',
      },
    ];
  }
}
