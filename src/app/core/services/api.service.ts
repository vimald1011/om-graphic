import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  Category,
  Product,
  Order,
  CustomOrder,
  User,
  Review,
  Cart,
  Offer,
  TrendingProduct,
} from '../models/index';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => new Error(error.error || 'API Error'));
  }

  // ======================
  //  CATEGORIES
  // ======================
  getCategories(): Observable<Category[]> {
    return this.http
      .get<Category[]>(`${this.baseUrl}/categories`)
      .pipe(catchError(this.handleError));
  }
  //======================
  // TRENDING
  // =====================

  getTrendigProduct(): Observable<TrendingProduct[]> {
    return this.http
      .get<TrendingProduct[]>(`${this.baseUrl}/trending`)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  PRODUCTS
  // ======================
  getProducts(): Observable<Product[]> {
    return this.http
      .get<Product[]>(`${this.baseUrl}/products`)
      .pipe(catchError(this.handleError));
  }

  getProductById(id: string): Observable<Product> {
    return this.http
      .get<Product>(`${this.baseUrl}/products/${id}`)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  CUSTOM ORDERS
  // ======================
  getCustomOrders(): Observable<CustomOrder[]> {
    return this.http
      .get<CustomOrder[]>(`${this.baseUrl}/customOrders`)
      .pipe(catchError(this.handleError));
  }

  createCustomOrder(data: CustomOrder): Observable<CustomOrder> {
    return this.http
      .post<CustomOrder>(`${this.baseUrl}/customOrders`, data)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  ORDERS
  // ======================
  getOrders(): Observable<Order[]> {
    return this.http
      .get<Order[]>(`${this.baseUrl}/orders`)
      .pipe(catchError(this.handleError));
  }

  createOrder(order: Order): Observable<Order> {
    return this.http
      .post<Order>(`${this.baseUrl}/orders`, order)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  USERS
  // ======================
  getUsers(): Observable<User[]> {
    return this.http
      .get<User[]>(`${this.baseUrl}/users`)
      .pipe(catchError(this.handleError));
  }

  getUser(id: string): Observable<User> {
    return this.http
      .get<User>(`${this.baseUrl}/users/${id}`)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  REVIEWS
  // ======================
  getReviews(productId: string): Observable<Review[]> {
    return this.http
      .get<Review[]>(`${this.baseUrl}/reviews?productId=${productId}`)
      .pipe(catchError(this.handleError));
  }

  addReview(review: Review): Observable<Review> {
    return this.http
      .post<Review>(`${this.baseUrl}/reviews`, review)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  CART
  // ======================
  getCart(userId: string): Observable<Cart[]> {
    return this.http
      .get<Cart[]>(`${this.baseUrl}/cart?userId=${userId}`)
      .pipe(catchError(this.handleError));
  }

  updateCart(cartId: string, data: Cart): Observable<Cart> {
    return this.http
      .put<Cart>(`${this.baseUrl}/cart/${cartId}`, data)
      .pipe(catchError(this.handleError));
  }

  // ======================
  //  OFFERS
  // ======================
  getOffers(): Observable<Offer[]> {
    return this.http
      .get<Offer[]>(`${this.baseUrl}/offers`)
      .pipe(catchError(this.handleError));
  }
}
