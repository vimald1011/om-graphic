import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private totalSource = new BehaviorSubject<number>(1290);
  total$ = this.totalSource.asObservable();

  updateTotal(amount: number) {
    this.totalSource.next(amount);
  }
}
