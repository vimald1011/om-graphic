import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-banner-cards',
  imports: [RouterLink, CommonModule],
  templateUrl: './banner-cards.component.html',
  styleUrl: './banner-cards.component.css',
})
export class BannerCardsComponent {
  banners = [
    {
      image: 'assets/images/banner-cards/banner3.png',
      offer: 'Upto 25% Off',
      title: 'Luxa Dark Chocolate',
      description: 'Very tasty & creamy vanilla flavour creamy muffins.',
      link: '/',
      bgClass: 'bg-banner-first',
    },
    {
      image: 'assets/images/banner-cards/banner4.png',
      offer: 'Upto 25% Off',
      title: 'Creamy Muffins',
      description: 'Very tasty & creamy vanilla flavour creamy muffins.',
      link: '/',
      bgClass: 'bg-banner-second',
    },
  ];
}
