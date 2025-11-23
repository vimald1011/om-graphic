import { CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-cart-toggler',
  imports: [CurrencyPipe],
  templateUrl: './cart-toggler.component.html',
  styleUrl: './cart-toggler.component.css',
})
export class CartTogglerComponent implements OnInit {
  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.total$.subscribe((val) => (this.total = val));
  }
}
