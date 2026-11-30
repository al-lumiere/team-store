import { describe, it, expect, beforeEach } from 'vitest';
import { state } from '../core/state.ts';
import { getSubtotal, getDiscount, getTotal, countCartItems } from '../core/cart-selectors.ts';
import type { Product } from '../core/types.ts';

const product = (id: string, price: number): Product => ({
  id,
  price,
  title: id,
  category: 'optics',
  categoryLabel: 'Оптика',
  image: '',
  description: '',
});

beforeEach(() => {
  state.products = [product('a', 249.99), product('b', 14.99)];
  state.cart = [];
  state.promo = null;
});

describe('cart selectors', () => {
  it('пустая корзина - 0', () => {
    expect(getSubtotal()).toBe(0);
  });
  it('подытог с учетом количества товаров', () => {
    state.cart = [
      { id: 'a', qty: 1 },
      { id: 'b', qty: 2 },
    ];
    expect(getSubtotal()).toBe(279.97);
  });
  it('считает количество штук, а не строк', () => {
    state.cart = [
      { id: 'a', qty: 2 },
      { id: 'b', qty: 1 },
    ];
    expect(countCartItems()).toBe(3);
  });
  it('применяет промокод и считает итог', () => {
    state.cart = [{ id: 'a', qty: 1 }];
    state.promo = { code: 'sale10', discountPercent: 10 };
    expect(getDiscount()).toBe(25);
    expect(getTotal()).toBe(224.99);
  });
  it('без промокода скидки нет', () => {
    state.cart = [{ id: 'a', qty: 1 }];
    expect(getDiscount()).toBe(0);
    expect(getTotal()).toBe(249.99);
  });
});
