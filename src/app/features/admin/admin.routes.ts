import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  // Admin Dashboard
  {
    path: '',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
  },

  // Product List / Manage Products
  {
    path: 'products',
    loadComponent: () =>
      import('./products/products.component').then((m) => m.ProductsComponent),
  },

  // Add Product
  {
    path: 'products/add',
    loadComponent: () =>
      import('./products/add-product/add-product.component').then(
        (m) => m.AddProductComponent
      ),
  },

  // Edit Product
  {
    path: 'products/edit/:id',
    loadComponent: () =>
      import('./products/edit-product/edit-product.component').then(
        (m) => m.EditProductComponent
      ),
  },

  // Orders
  {
    path: 'orders',
    loadComponent: () =>
      import('./orders/orders.component').then((m) => m.OrdersComponent),
  },

  // Customers
  {
    path: 'customers',
    loadComponent: () =>
      import('./customers/customers.component').then(
        (m) => m.CustomersComponent
      ),
  },

  // Banners
  {
    path: 'banners',
    loadComponent: () =>
      import('./banners/banners.component').then((m) => m.BannersComponent),
  },
];
