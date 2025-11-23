import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { TrendingProduct } from '../../../../core/models';
import { ApiService } from '../../../../core/services/api.service';

@Component({
  selector: 'app-trending-products',
  imports: [CommonModule],
  templateUrl: './trending-products.component.html',
  styleUrl: './trending-products.component.css',
})
export class TrendingProductsComponent implements OnInit {
  constructor(private __trendingAPI: ApiService) {}

  // 🔹 Tabs list
  tabs = [
    { id: 'all', label: 'All' },
    { id: 'fruits', label: 'Fruits & Veges' },
    { id: 'juices', label: 'Juices' },
  ];

  // 🔹 Active tab as signal
  activeTab = signal('all');

  // 🔹 Products as signal
  products: TrendingProduct[] = [];

  ngOnInit(): void {
    this.__trendingAPI.getTrendigProduct().subscribe((res) => {
      this.products = res;
    });
  }

  // 🔹 Tab change function
  changeTab(tabId: string) {
    this.activeTab.set(tabId);
  }
}
