import { Component, OnInit } from '@angular/core';
import { Product } from '../../../../core/models/index';
import { ProductCardComponent } from '../../../../shared/ui/product-card/product-card.component';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../core/services/api.service';

@Component({
  selector: 'app-best-selling-products',
  imports: [ProductCardComponent, CommonModule],
  templateUrl: './best-selling-products.component.html',
  styleUrl: './best-selling-products.component.css',
})
export class BestSellingProductsComponent implements OnInit {
  bestSellingProducts: Product[] = [
    {
      id: 2,
      title: 'visiting card',
      image: 'assets/images/visitingcard.jpg',
      price: 23,
      oldPrice: 36,
      rating: 22,
    },
  ];

  constructor(private api: ApiService) {}
  ngOnInit(): void {
    this.api.getTrendigProduct().subscribe((res) => {
      this.bestSellingProducts;
    });
  }
}
