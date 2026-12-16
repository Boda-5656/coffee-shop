import { AuthService } from '../../core/auth/auth.service';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    localStorage.removeItem('coffeeOrders');
    authService = jasmine.createSpyObj<AuthService>('AuthService', ['getCurrentUser']);
    authService.getCurrentUser.and.returnValue(null);
    service = new OrderService(authService);
  });

  it('restores orders and continues the order-number sequence', () => {
    expect(service.getNextOrderNumber()).toBe(1);
    service.createOrder({
      orderNumber: 1,
      customerName: 'Test customer',
      phone: '01000000000',
      branch: 'Main',
      orderType: 'takeaway',
      paymentMethod: 'cash',
      items: [{ id: 'coffee-1', name: 'Latte', price: 75, quantity: 1 }],
      total: 75
    });

    const restoredAuthService = jasmine.createSpyObj<AuthService>('AuthService', ['getCurrentUser']);
    restoredAuthService.getCurrentUser.and.returnValue(null);
    const restoredService = new OrderService(restoredAuthService);

    expect(restoredService.getOrders().length).toBe(1);
    expect(restoredService.getNextOrderNumber()).toBe(2);
  });

  it('removes paid orders from the cashier queue and prevents duplicate payment', () => {
    const order = service.createOrder({
      orderNumber: 1,
      customerName: 'Test customer',
      phone: '01000000000',
      branch: 'Main',
      orderType: 'takeaway',
      paymentMethod: 'cash',
      items: [{ id: 'coffee-1', name: 'Latte', price: 75, quantity: 1 }],
      total: 75
    });

    service.completePayment(order.id, 'cash');
    service.completePayment(order.id, 'card');

    expect(service.getCashierQueue()).toEqual([]);
    expect(service.getCashierSummary().totalRevenue).toBe(75);
    expect(service.getCashierSummary().cashRevenue).toBe(75);
    expect(service.getCashierSummary().cardRevenue).toBe(0);
  });

  it('keeps yesterday orders in history but out of today queues and numbering', () => {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    localStorage.setItem('coffeeOrders', JSON.stringify([{
      id: 'yesterday-order',
      orderNumber: 8,
      customerName: 'Yesterday customer',
      phone: '01000000000',
      branch: 'Main',
      orderType: 'takeaway',
      paymentMethod: 'cash',
      items: [{ id: 'coffee-1', name: 'Latte', price: 75, quantity: 1 }],
      total: 75,
      status: 'pending',
      createdAt: yesterday
    }]));

    const nextDayService = new OrderService(authService);

    expect(nextDayService.getOrders().length).toBe(1);
    expect(nextDayService.getTodaysOrders()).toEqual([]);
    expect(nextDayService.getCashierQueue()).toEqual([]);
    expect(nextDayService.getNextOrderNumber()).toBe(1);
    expect(nextDayService.getCashierSummary().pendingOrders).toBe(0);
  });
});
