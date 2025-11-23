import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { CategoryService } from '../../../../core/services/category.service';

@Component({
  selector: 'app-categories-slider',
  imports: [RouterLink],
  templateUrl: './categories-slider.component.html',
  styleUrl: './categories-slider.component.css',
})
export class CategoriesSliderComponent implements AfterViewInit, OnInit {
  categories: any[] = [];

  constructor(private __catItem: CategoryService) {}

  ngOnInit(): void {
    this.categories = this.__catItem.categoriesItems();
  }

  ngAfterViewInit() {
    const swiper = new Swiper('.category-carousel', {
      modules: [Navigation],
      slidesPerView: 6,
      spaceBetween: 20,
      navigation: {
        nextEl: '.category-carousel-next',
        prevEl: '.category-carousel-prev',
      },
      loop: true,
    });
  }
}
