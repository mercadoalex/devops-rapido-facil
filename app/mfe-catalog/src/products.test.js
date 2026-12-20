import { describe, it, expect } from 'vitest';
import { products, formatPrice } from './products.js';

describe('formatPrice', () => {
  it('muestra dos decimales', () => {
    expect(formatPrice(250)).toBe('$250.00');
  });
});

describe('products', () => {
  it('tiene al menos un producto con precio', () => {
    expect(products.length).toBeGreaterThan(0);
    expect(products.every((p) => p.price > 0)).toBe(true);
  });
});
