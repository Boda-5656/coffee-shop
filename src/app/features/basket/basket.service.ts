import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface BasketItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

function isBasketItem(value: unknown): value is BasketItem {
  if (typeof value !== 'object' || value === null) return false;

  const item = value as Partial<BasketItem>;
  return typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' && Number.isFinite(item.price) &&
    typeof item.quantity === 'number' && Number.isInteger(item.quantity) && item.quantity > 0 &&
    (item.image === undefined || typeof item.image === 'string');
}

@Injectable({
  providedIn: 'root'
})
export class BasketService {
  private readonly storageKey = 'basket';
  private basketItems = new BehaviorSubject<BasketItem[]>(this.loadItems());
  public basketItems$ = this.basketItems.asObservable();

  private totalPrice = new BehaviorSubject<number>(this.calculateTotal(this.basketItems.value));
  public totalPrice$ = this.totalPrice.asObservable();

  private itemCount = new BehaviorSubject<number>(this.calculateItemCount(this.basketItems.value));
  public itemCount$ = this.itemCount.asObservable();

  addItem(item: BasketItem): void {
    const currentItems = this.basketItems.value;
    const existingItem = currentItems.find(i => i.id === item.id);

    if (existingItem) {
      this.setItems(currentItems.map(current =>
        current.id === item.id ? { ...current, quantity: current.quantity + item.quantity } : current
      ));
    } else {
      this.setItems([...currentItems, { ...item }]);
    }
  }

  removeItem(itemId: string): void {
    this.setItems(this.basketItems.value.filter(item => item.id !== itemId));
  }

  updateQuantity(itemId: string, quantity: number): void {
    const items = this.basketItems.value;
    const item = items.find(i => i.id === itemId);

    if (item) {
      if (quantity <= 0) {
        this.removeItem(itemId);
      } else {
        this.setItems(items.map(current =>
          current.id === itemId ? { ...current, quantity } : current
        ));
      }
    }
  }

  private loadItems(): BasketItem[] {
    const storedItems = localStorage.getItem(this.storageKey);
    if (!storedItems) return [];

    try {
      const items: unknown = JSON.parse(storedItems);
      if (!Array.isArray(items) || !items.every(isBasketItem)) {
        throw new Error('Stored basket contains invalid items.');
      }
      return items;
    } catch (error) {
      console.error('Unable to load the saved basket.', error);
      return [];
    }
  }

  private setItems(items: BasketItem[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.basketItems.next(items);
    this.totalPrice.next(this.calculateTotal(items));
    this.itemCount.next(this.calculateItemCount(items));
  }

  private calculateTotal(items: BasketItem[]): number {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  private calculateItemCount(items: BasketItem[]): number {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getBasketItems(): BasketItem[] {
    return this.basketItems.value;
  }

  getTotalPrice(): number {
    return this.totalPrice.value;
  }

  clearBasket(): void {
    this.setItems([]);
  }
}