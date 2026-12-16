import { Component } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';
import { MenuService } from '../../../features/menu/menu.service';
import { OrderService } from '../../../features/orders/order.service';
import { Category } from '../../../shared/models/category.model';
import { MenuItem } from '../../../shared/models/menu-item.model';
import { Order } from '../../models/order.model';
import { Language, LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-cashier-dashboard',
  standalone: false,
  templateUrl: './cashier-dashboard.component.html',
  styleUrls: ['./cashier-dashboard.component.css']
})
export class CashierDashboardComponent {
  customerName = 'Walk-in Customer';
  customerPhone = '';
  orderType: 'dine-in' | 'takeaway' = 'dine-in';
  paymentMethod: 'cash' | 'card' | 'wallet' = 'cash';
  selectedCategoryId = '';
  manualItems: Array<{ item: MenuItem; quantity: number }> = [];

  constructor(
    public orderService: OrderService,
    public authService: AuthService,
    private menuService: MenuService,
    public languageService: LanguageService
  ) {
    const categories = this.menuService.getCategories();
    this.selectedCategoryId = categories[0]?.id || '';
  }

  get categories(): Category[] {
    return this.menuService.getCategories();
  }

  get activeCategory(): Category | undefined {
    return this.categories.find(category => category.id === this.selectedCategoryId);
  }

  get availableItems(): MenuItem[] {
    return this.activeCategory?.data.filter(item => item.available !== false) ?? [];
  }

  get orders(): Order[] {
    return this.orderService.getCashierQueue();
  }

  get summary() {
    return this.orderService.getCashierSummary();
  }

  get currentUserName(): string {
    return this.authService.getCurrentUser()?.name || this.languageService.translate('Cashier');
  }

  get manualOrderTotal(): number {
    return this.manualItems.reduce((total, entry) => total + (entry.item.price * entry.quantity), 0);
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  selectLanguage(language: Language): void {
    this.languageService.setLanguage(language);
  }

  addItemToManualOrder(item: MenuItem): void {
    const existing = this.manualItems.find(entry => entry.item.id === item.id);
    if (existing) {
      existing.quantity += 1;
      return;
    }
    this.manualItems.push({ item, quantity: 1 });
  }

  updateManualQuantity(itemId: string, delta: number): void {
    const current = this.manualItems.find(entry => entry.item.id === itemId);
    if (!current) return;

    current.quantity += delta;
    if (current.quantity <= 0) {
      this.manualItems = this.manualItems.filter(entry => entry.item.id !== itemId);
    }
  }

  submitManualOrder(): void {
    if (!this.manualItems.length) return;

    const nextOrderNumber = this.orderService.getNextOrderNumber();

    const order = this.orderService.createOrder({
      orderNumber: nextOrderNumber,
      customerName: this.customerName.trim() || 'Walk-in Customer',
      phone: this.customerPhone.trim() || 'Manual walk-in',
      branch: 'Main Branch',
      orderType: this.orderType,
      tableNumber: this.orderType === 'dine-in' ? 'Counter' : undefined,
      paymentMethod: this.paymentMethod,
      items: this.manualItems.map(({ item, quantity }) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity,
        image: item.image
      })),
      total: this.manualOrderTotal,
      assignedStaffId: this.authService.getCurrentUser()?.id,
      assignedStaffName: this.authService.getCurrentUser()?.name
    });

    this.manualItems = [];
    this.customerName = 'Walk-in Customer';
    this.customerPhone = '';
    this.orderType = 'dine-in';
    this.paymentMethod = 'cash';
    this.selectedCategoryId = this.categories[0]?.id || '';
  }

  markPaid(order: Order, paymentMethod: 'cash' | 'card' | 'wallet' = 'cash'): void {
    this.orderService.completePayment(order.id, paymentMethod);
  }

  statusLabel(status: Order['status']): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

}
