import { Component } from '@angular/core';
import { OffersSectionComponent } from './sections/offers-section/offers-section.component';
import { CategoriesSliderComponent } from './sections/categories-slider/categories-slider.component';
import { FeaturedProductsComponent } from './sections/featured-products/featured-products.component';
import { HeroBannerComponent } from './sections/hero-banner/hero-banner.component';
import { TrendingProductsComponent } from './sections/trending-products/trending-products.component';
import { BannerCardsComponent } from './sections/banner-cards/banner-cards.component';
import { BestSellingProductsComponent } from './sections/best-selling-products/best-selling-products.component';

@Component({
  selector: 'app-home',
  imports: [
    OffersSectionComponent,
    CategoriesSliderComponent,
    FeaturedProductsComponent,
    HeroBannerComponent,
    TrendingProductsComponent,
    BannerCardsComponent,
    BestSellingProductsComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
