import { Component } from '@angular/core';
import { MenuService } from '../../features/menu/menu.service';
import { OrderService } from '../../features/orders/order.service';
import { Order } from '../../shared/models/order.model';
import { AuthService } from '../../core/auth/auth.service';

@Component({
	selector: 'app-admin-dashboard',
	standalone: false,
	templateUrl: './dashboard.component.html',
	styleUrls: ['./dashboard.component.css', './dashboard.mobile.css', '../admin-mobile.css']
})
export class DashboardComponent {
	dailyTarget = 5000;
	constructor(public menuService: MenuService, public orderService: OrderService, public authService: AuthService) {}

	get categories() { return this.menuService.getCategories(); }
	get totalItems(): number { return this.categories.reduce((total, category) => total + category.data.length, 0); }
	get orders(): Order[] { return this.orderService.getOrders(); }
	get revenue(): number { return this.orders.filter(order => order.status !== 'cancelled').reduce((sum, order) => sum + order.total, 0); }
	get dailyRevenue(): number {
		const today = new Date().toDateString();
		return this.orders.filter(order => new Date(order.createdAt).toDateString() === today && order.status !== 'cancelled').reduce((sum, order) => sum + order.total, 0);
	}
	get targetProgress(): number { return Math.min((this.dailyRevenue / this.dailyTarget) * 100, 100); }
	get targetReached(): boolean { return this.dailyRevenue >= this.dailyTarget; }
	get pendingCount(): number { return this.orderService.getTodaysOrders().filter(order => order.status === 'pending').length; }
	get recentOrders(): Order[] { return this.orderService.getTodaysOrders().slice(0, 5); }
	get topItems() { return this.orderService.getItemSales('today').slice(0, 5); }
	get staffPerformance() { return this.orderService.getStaffPerformance(); }
}
