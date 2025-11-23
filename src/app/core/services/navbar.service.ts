import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NavbarService {
  getMenuItems() {
    return [
      { label: 'Visiting Cards', route: '/product' },
      { label: 'Stationery, Letterheads & Notebooks', route: '/product' },
      { label: 'Stamps and Ink', route: '/product' },
      { label: 'Signs, Posters & Marketing Materials', route: '/product' },
      { label: 'Labels, Stickers & Packaging', route: '/product' },
      { label: 'Clothing, Caps & Bags', route: '/product' },
      { label: 'Mugs, Albums & Gifts', route: '/product' },
      { label: 'Custom Polo T-shirts', route: '/product' },
      { label: 'Calendars, Notebooks & Diaries', route: '/product' },
      { label: 'Custom Winter Wear', route: '/product' },
    ];
  }
}
