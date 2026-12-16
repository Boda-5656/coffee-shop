import { BasketService } from './basket.service';

describe('BasketService', () => {
  beforeEach(() => {
    localStorage.removeItem('basket');
  });

  it('restores saved items and recalculates totals', () => {
    const basket = new BasketService();
    basket.addItem({ id: 'coffee-1', name: 'Latte', price: 75, quantity: 2 });

    const restoredBasket = new BasketService();

    expect(restoredBasket.getBasketItems().length).toBe(1);
    expect(restoredBasket.getTotalPrice()).toBe(150);
    expect(localStorage.getItem('basket')).toContain('coffee-1');
  });

  it('persists quantity changes and clearing the basket', () => {
    const basket = new BasketService();
    basket.addItem({ id: 'coffee-1', name: 'Latte', price: 75, quantity: 1 });
    basket.updateQuantity('coffee-1', 3);

    expect(new BasketService().getTotalPrice()).toBe(225);

    basket.clearBasket();

    expect(new BasketService().getBasketItems()).toEqual([]);
    expect(new BasketService().getTotalPrice()).toBe(0);
  });
});
