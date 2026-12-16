import { Injectable } from '@angular/core';
import { OrderService } from '../orders/order.service';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {
  constructor(private orderService: OrderService) {}

  getNextOrderNumber(): number {
    return this.orderService.getNextOrderNumber();
  }
}
