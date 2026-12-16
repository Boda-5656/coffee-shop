import { Component } from '@angular/core';
import { OrderService } from '../../../features/orders/order.service';
import { Order } from '../../../shared/models/order.model';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
	selector: 'app-admin-order-list',
	standalone: false,
	templateUrl: './order-list.component.html',
	styleUrls: ['./order-list.component.css', '../../admin-mobile.css']
})
export class OrderListComponent {
	filter: 'all' | Order['status'] = 'all';
	search = '';
	readonly statuses: Order['status'][] = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];

	constructor(public orderService: OrderService, public authService: AuthService) {}

	get orders(): Order[] {
		const query = this.search.trim().toLowerCase();
		return this.orderService.getOrders().filter(order => {
			const matchesStatus = this.filter === 'all' || order.status === this.filter;
			const matchesSearch = !query || order.customerName.toLowerCase().includes(query) || String(order.orderNumber).includes(query) || order.phone.includes(query);
			return matchesStatus && matchesSearch;
		});
	}

	changeStatus(order: Order, status: Order['status']): void {
		this.orderService.updateStatus(order.id, status);
	}

	statusLabel(status: Order['status']): string { return status.charAt(0).toUpperCase() + status.slice(1); }
}
