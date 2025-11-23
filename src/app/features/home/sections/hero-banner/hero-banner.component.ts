import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  imports: [RouterLink],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.css',
})
export class HeroBannerComponent {
  heroItems: any[] = [
    {
      label: 'My Name, My Pride',
      subline: 'Keep warm, look sharp, show your brand',
      priceHint: '100 Visiting Cards at Rs 200',
      route: '/visiting-cards',
      imageUrl: '/assets/images/hero/hero_banner.webp',
    },
    {
      label: 'Custom Winter Wear',
      subline: 'Keep warm, look sharp, show your brand',
      priceHint: '1 Starting at Rs 850',
      route: '/winter-wear',
      imageUrl: '/assets/images/hero/hero_banner_1.webp',
    },
  ];
}
