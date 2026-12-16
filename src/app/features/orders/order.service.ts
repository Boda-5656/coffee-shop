import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Order } from '../../shared/models/order.model';
import { AuthService } from '../../core/auth/auth.service';

function isOrderItem(value: unknown): boolean {
	if (typeof value !== 'object' || value === null) return false;
	const item = value as Partial<Order['items'][number]>;
	return typeof item.id === 'string' &&
		typeof item.name === 'string' &&
		typeof item.price === 'number' && Number.isFinite(item.price) &&
		typeof item.quantity === 'number' && Number.isInteger(item.quantity) && item.quantity > 0;
}

function isOrder(value: unknown): value is Order {
	if (typeof value !== 'object' || value === null) return false;
	const order = value as Partial<Order>;
	return typeof order.id === 'string' &&
		typeof order.orderNumber === 'number' && Number.isSafeInteger(order.orderNumber) && order.orderNumber > 0 &&
		typeof order.customerName === 'string' &&
		typeof order.phone === 'string' &&
		typeof order.branch === 'string' &&
		(order.orderType === 'dine-in' || order.orderType === 'takeaway') &&
		typeof order.paymentMethod === 'string' &&
		Array.isArray(order.items) && order.items.every(isOrderItem) &&
		typeof order.total === 'number' && Number.isFinite(order.total) &&
		['pending', 'preparing', 'ready', 'completed', 'cancelled'].includes(order.status ?? '') &&
		typeof order.createdAt === 'string';
}

export interface ItemSalesSummary {
	itemId: string;
	itemName: string;
	quantity: number;
	revenue: number;
}

export interface StaffPerformanceSummary {
	staffId: number;
	staffName: string;
	assigned: number;
	completed: number;
	completionRate: number;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
	private readonly storageKey = 'coffeeOrders';
	private readonly ordersSubject = new BehaviorSubject<Order[]>(this.loadOrders());
	readonly orders$ = this.ordersSubject.asObservable();

	constructor(private authService: AuthService) {}

	getOrders(): Order[] { return this.ordersSubject.value; }

	getTodaysOrders(): Order[] {
		return this.ordersSubject.value.filter(order => this.isToday(order.createdAt));
	}

	getNextOrderNumber(): number {
		return this.getTodaysOrders().reduce((max, order) => Math.max(max, order.orderNumber), 0) + 1;
	}

	getItemSales(period: 'today' | 'month' | 'year' | 'all' = 'all'): ItemSalesSummary[] {
		const now = new Date();
		const totals = new Map<string, ItemSalesSummary>();
		for (const order of this.ordersSubject.value) {
			if (order.status === 'cancelled') continue;
			const date = new Date(order.createdAt);
			const included = period === 'all' ||
				(period === 'today' && date.toDateString() === now.toDateString()) ||
				(period === 'month' && date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()) ||
				(period === 'year' && date.getFullYear() === now.getFullYear());
			if (!included) continue;
			for (const item of order.items) {
				const current = totals.get(item.id) || { itemId: item.id, itemName: item.name, quantity: 0, revenue: 0 };
				current.quantity += item.quantity;
				current.revenue += item.price * item.quantity;
				totals.set(item.id, current);
			}
		}
		return [...totals.values()].sort((a, b) => b.quantity - a.quantity);
	}

	getStaffPerformance(): StaffPerformanceSummary[] {
		const totals = new Map<number, StaffPerformanceSummary>();
		for (const order of this.ordersSubject.value) {
			if (!order.assignedStaffId || !order.assignedStaffName) continue;
			const current = totals.get(order.assignedStaffId) || { staffId: order.assignedStaffId, staffName: order.assignedStaffName, assigned: 0, completed: 0, completionRate: 0 };
			current.assigned += 1;
			if (order.status === 'completed') current.completed += 1;
			current.completionRate = Math.round((current.completed / current.assigned) * 100);
			totals.set(order.assignedStaffId, current);
		}
		return [...totals.values()].sort((a, b) => b.completionRate - a.completionRate);
	}

	createOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): Order {
		const created: Order = {
			...order,
			id: this.createOrderId(),
			status: 'pending',
			createdAt: new Date().toISOString()
		};
		this.setOrders([created, ...this.ordersSubject.value]);
		return created;
	}

	getCashierQueue(): Order[] {
		return [...this.getTodaysOrders()]
			.filter(order => order.status !== 'cancelled' && order.status !== 'completed')
			.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
			.slice(0, 20);
	}

	getCashierSummary() {
		const completedOrders = this.ordersSubject.value.filter(order =>
			order.status === 'completed' && this.isToday(order.completedAt || order.createdAt)
		);
		const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
		const cashRevenue = completedOrders
			.filter(order => order.paymentMethod.toLowerCase().includes('cash'))
			.reduce((sum, order) => sum + order.total, 0);
		const cardRevenue = completedOrders
			.filter(order => order.paymentMethod.toLowerCase().includes('card') || order.paymentMethod.toLowerCase().includes('wallet'))
			.reduce((sum, order) => sum + order.total, 0);
		return {
			totalRevenue,
			cashRevenue,
			cardRevenue,
			completedOrdersToday: completedOrders.length,
			pendingOrders: this.getTodaysOrders().filter(order => ['pending', 'preparing', 'ready'].includes(order.status)).length
		};
	}

	updateStatus(id: string, status: Order['status']): void {
		const user = this.authService.getCurrentUser();
		const updatedAt = new Date().toISOString();
		this.setOrders(this.ordersSubject.value.map(order => {
			if (order.id !== id) return order;
			return {
				...order,
				status,
				assignedStaffId: user?.id || order.assignedStaffId,
				assignedStaffName: user?.name || order.assignedStaffName,
				preparedAt: status === 'ready' ? updatedAt : status === 'completed' ? order.preparedAt : undefined,
				completedAt: status === 'completed' ? updatedAt : undefined
			};
		}));
	}

	completePayment(id: string, paymentMethod: string): void {
		const user = this.authService.getCurrentUser();
		this.setOrders(this.ordersSubject.value.map(order => {
			if (order.id !== id || order.status === 'completed' || order.status === 'cancelled') return order;
			return {
				...order,
				paymentMethod: paymentMethod || order.paymentMethod,
				status: 'completed',
				assignedStaffId: user?.id || order.assignedStaffId,
				assignedStaffName: user?.name || order.assignedStaffName,
				completedAt: new Date().toISOString()
			};
		}));
	}

	private loadOrders(): Order[] {
		const storedOrders = localStorage.getItem(this.storageKey);
		if (!storedOrders) return [];

		try {
			const orders: unknown = JSON.parse(storedOrders);
			if (!Array.isArray(orders) || !orders.every(isOrder)) {
				throw new Error('Stored orders contain invalid entries.');
			}
			return orders;
		} catch (error) {
			console.error('Unable to load saved orders.', error);
			return [];
		}
	}

	private createOrderId(): string {
		const timestamp = Date.now();
		let id = `order-${timestamp}`;
		let suffix = 1;
		while (this.ordersSubject.value.some(order => order.id === id)) {
			id = `order-${timestamp}-${suffix++}`;
		}
		return id;
	}

	private isToday(dateValue: string): boolean {
		const date = new Date(dateValue);
		return !Number.isNaN(date.getTime()) && date.toDateString() === new Date().toDateString();
	}

	private setOrders(orders: Order[]): void {
		localStorage.setItem(this.storageKey, JSON.stringify(orders));
		this.ordersSubject.next(orders);
	}
}
