import { Routes } from '@angular/router';

export const CHECKOUT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./address/address.component').then((m) => m.AddressComponent),
  },
  {
    path: 'payment',
    loadComponent: () =>
      import('./payment/payment.component').then((m) => m.PaymentComponent),
  },
  {
    path: 'summary',
    loadComponent: () =>
      import('./order-summary/order-summary.component').then(
        (m) => m.OrderSummaryComponent
      ),
  },
];
