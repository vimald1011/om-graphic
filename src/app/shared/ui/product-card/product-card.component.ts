import { Component, Input } from '@angular/core';
import { Product } from '../../../core/models/index';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input() data!: Product;
  @Input() cardStyle: 'default' | 'compact' | 'wide' = 'default';
}
