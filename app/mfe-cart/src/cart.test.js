import { describe, it, expect } from 'vitest';
import { addItem, total } from './cart.js';

const taza = { id: 2, name: 'Taza', price: 120 };

describe('addItem', () => {
  it('agrega un producto nuevo con cantidad 1', () => {
    expect(addItem([], taza)).toEqual([{ ...taza, qty: 1 }]);
  });

  it('suma la cantidad si el producto ya existe', () => {
    const items = addItem(addItem([], taza), taza);
    expect(items[0].qty).toBe(2);
  });
});

describe('total', () => {
  it('suma precio por cantidad', () => {
    const items = addItem(addItem([], taza), taza);
    expect(total(items)).toBe(240);
  });
});
